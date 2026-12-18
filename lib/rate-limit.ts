import crypto from "node:crypto";
import type { NextRequest } from "next/server";

const COOKIE_NAME = "uk_dispatch_rl";
const WINDOW_SECONDS = 10 * 60; // 10 minutes
const MAX_SUBMISSIONS_COOKIE = 3;
const MAX_SUBMISSIONS_REDIS = 5;

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
  cookieValue?: string;
  cookieMaxAge: number;
}

/**
 * Derive an HMAC signing secret without hardcoding credentials.
 * Uses RATE_LIMIT_SECRET when set, or derives a keyed SHA-256 secret from RESEND_API_KEY.
 */
function getSigningSecret(): string | null {
  const explicit = process.env.RATE_LIMIT_SECRET?.trim();
  if (explicit) return explicit;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    return crypto.createHash("sha256").update(`rl:${resendKey}`).digest("hex");
  }
  return null;
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");
}

function verifyAndParseCookie(
  rawCookie: string | undefined,
  secret: string,
  nowSec: number
): number[] {
  if (!rawCookie) return [];
  const parts = rawCookie.split(".");
  if (parts.length !== 2) return [];

  const [payloadB64, sig] = parts;
  const expected = signPayload(payloadB64, secret);

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return [];
  }

  try {
    const decoded = Buffer.from(payloadB64, "base64url").toString("utf8");
    const parsed = JSON.parse(decoded);
    if (!Array.isArray(parsed)) return [];
    const cutoff = nowSec - WINDOW_SECONDS;
    return parsed
      .filter((t): t is number => typeof t === "number" && Number.isFinite(t) && t > cutoff)
      .slice(-MAX_SUBMISSIONS_COOKIE);
  } catch {
    return [];
  }
}

function buildSignedCookie(timestamps: number[], secret: string): string {
  const payloadB64 = Buffer.from(JSON.stringify(timestamps), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

/** Hash client IP so raw IP addresses are not stored in external Redis keys. */
function getHashedClientIp(request: NextRequest): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const ip = forwarded?.split(",")[0]?.trim() || realIp?.trim();
  if (!ip) return null;
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

/**
 * Optional distributed IP-based fixed-window check via Upstash Redis REST API.
 * Safe for Vercel serverless functions across cold starts without extra runtime state.
 */
async function checkUpstashRedisLimit(
  request: NextRequest
): Promise<{ allowed: boolean; retryAfterSeconds: number } | null> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!redisUrl || !redisToken) return null;

  const ipHash = getHashedClientIp(request);
  if (!ipHash) return null;

  const key = `contact:rl:${ipHash}`;
  try {
    const res = await fetch(`${redisUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["TTL", key],
      ]),
      cache: "no-store",
    });

    if (!res.ok) return null;
    const results = (await res.json()) as Array<{ result?: number }>;
    const count = Number(results?.[0]?.result ?? 0);
    let ttl = Number(results?.[1]?.result ?? -1);

    if (count === 1 || ttl < 0) {
      await fetch(`${redisUrl.replace(/\/$/, "")}/EXPIRE/${key}/${WINDOW_SECONDS}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${redisToken}` },
        cache: "no-store",
      });
      ttl = WINDOW_SECONDS;
    }

    if (count > MAX_SUBMISSIONS_REDIS) {
      return { allowed: false, retryAfterSeconds: Math.max(1, ttl) };
    }
    return { allowed: true, retryAfterSeconds: 0 };
  } catch {
    return null;
  }
}

/**
 * Stateless serverless-safe rate limiter:
 * 1. Enforces distributed Upstash Redis IP limits when UPSTASH_REDIS_REST_* are configured.
 * 2. Enforces an HMAC-SHA256 signed HttpOnly sliding-window cookie across serverless instances.
 */
export async function checkContactRateLimit(
  request: NextRequest,
  nowMs: number = Date.now()
): Promise<RateLimitResult> {
  const redisResult = await checkUpstashRedisLimit(request);
  if (redisResult && !redisResult.allowed) {
    return {
      allowed: false,
      retryAfterSeconds: redisResult.retryAfterSeconds,
      cookieMaxAge: WINDOW_SECONDS,
    };
  }

  const secret = getSigningSecret();
  if (!secret) {
    return {
      allowed: true,
      retryAfterSeconds: 0,
      cookieMaxAge: WINDOW_SECONDS,
    };
  }

  const nowSec = Math.floor(nowMs / 1000);
  const rawCookie = request.cookies.get(COOKIE_NAME)?.value;
  const recent = verifyAndParseCookie(rawCookie, secret, nowSec);

  if (recent.length >= MAX_SUBMISSIONS_COOKIE) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(1, oldest + WINDOW_SECONDS - nowSec);
    return {
      allowed: false,
      retryAfterSeconds,
      cookieMaxAge: WINDOW_SECONDS,
    };
  }

  const updated = [...recent, nowSec];
  return {
    allowed: true,
    retryAfterSeconds: 0,
    cookieValue: buildSignedCookie(updated, secret),
    cookieMaxAge: WINDOW_SECONDS,
  };
}

export const RATE_LIMIT_COOKIE_NAME = COOKIE_NAME;
