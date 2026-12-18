import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import {
  buildContactEmail,
  CONTACT_LIMITS,
  validateContactPayload,
} from "@/lib/contact";
import {
  checkContactRateLimit,
  RATE_LIMIT_COOKIE_NAME,
} from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Unsupported content type." },
      { status: 415 }
    );
  }

  let rawBodyText: string;
  try {
    rawBodyText = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Unable to read request body." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBodyText, "utf8") > CONTACT_LIMITS.maxBodyBytes) {
    return NextResponse.json(
      { error: "Request payload exceeds size limit." },
      { status: 413 }
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBodyText);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(parsedBody);
  if (!validation.ok) {
    return NextResponse.json(
      {
        error: validation.error,
        ...(validation.fieldErrors ? { fieldErrors: validation.fieldErrors } : {}),
      },
      { status: validation.status }
    );
  }

  // Serverless-safe rate limit (Upstash Redis IP check when configured + signed HttpOnly cookie)
  const rateLimit = await checkContactRateLimit(request);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many dispatches sent recently. Please wait a few minutes before sending another.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    console.error("Contact API misconfigured: missing required email environment variables.");
    return NextResponse.json(
      { error: "Contact service is not configured yet." },
      { status: 500 }
    );
  }

  const emailContent = buildContactEmail(validation.data);
  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: validation.data.email,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    });

    if (error || !data?.id) {
      console.error("Resend delivery failed:", error?.message ?? "Missing email ID");
      return NextResponse.json(
        {
          error:
            "Unable to deliver your dispatch right now. Please try again later or email directly.",
        },
        { status: 502 }
      );
    }

    const response = NextResponse.json(
      {
        ok: true,
        id: data.id,
        message: "Dispatch received. Thank you for reaching out — I will reply soon.",
      },
      { status: 200 }
    );

    if (rateLimit.cookieValue) {
      response.cookies.set({
        name: RATE_LIMIT_COOKIE_NAME,
        value: rateLimit.cookieValue,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/api/contact",
        maxAge: rateLimit.cookieMaxAge,
      });
    }

    return response;
  } catch (err) {
    console.error(
      "Resend unexpected error:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      {
        error:
          "Unable to deliver your dispatch right now. Please try again later or email directly.",
      },
      { status: 502 }
    );
  }
}
