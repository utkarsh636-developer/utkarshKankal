"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════
   MOTION PRESETS
   All animations respect prefers-reduced-motion via Framer Motion's
   built-in support (it reads the media query and skips transitions).
═══════════════════════════════════════════════════════════════════════ */
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0, distance = 28) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease },
  },
});

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.1, delay, ease },
  },
});

/* ═══════════════════════════════════════════════════════════════════════
   BACKGROUND — TOPOGRAPHIC CONTOURS
   Two corner compositions: upper-right and lower-right.
   Elevated contour lines imitating old survey maps.
═══════════════════════════════════════════════════════════════════════ */
function TopoContoursTopRight() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-0 right-0 w-[500px] lg:w-[700px] h-[460px] pointer-events-none select-none overflow-hidden"
      style={{ opacity: 0.18 }}
    >
      <svg viewBox="0 0 700 460" fill="none" className="w-full h-full">
        {[
          "M 700,10 C 590,8 500,70 460,145 C 420,222 440,290 490,338 C 542,388 630,405 700,410",
          "M 700,50 C 605,48 528,102 492,172 C 455,243 474,306 522,350 C 572,396 648,410 700,415",
          "M 700,92 C 625,90 558,136 526,200 C 494,265 512,322 558,363 C 605,404 665,414 700,418",
          "M 700,135 C 648,133 592,170 565,228 C 538,287 554,336 597,374 C 639,410 683,418 700,420",
          "M 700,180 C 668,178 626,206 606,257 C 586,308 600,347 636,380 C 672,412 695,418 700,420",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="#C6A16A"
            strokeWidth={i === 0 || i === 3 ? 1.1 : 0.75}
          />
        ))}
        {/* Secondary lobe sweeping in from top */}
        {[
          "M 420,0 C 390,55 400,120 445,178 C 490,236 565,268 640,248",
          "M 370,0 C 342,66 352,138 405,205 C 458,272 538,304 616,284",
          "M 320,0 C 295,78 305,158 362,232 C 420,306 505,338 594,318",
        ].map((d, i) => (
          <path
            key={`lobe-${i}`}
            d={d}
            stroke="#C6A16A"
            strokeWidth={0.6 - i * 0.1}
          />
        ))}
        {/* Altitude tick marks on the outermost contour */}
        {[
          { x: 490, y: 338, label: "2400" },
          { x: 460, y: 145, label: "2600" },
          { x: 700, y: 10, label: "2800" },
        ].map(({ x, y, label }) => (
          <g key={label} transform={`translate(${x},${y})`}>
            <line x1="0" y1="0" x2="8" y2="-4" stroke="#C6A16A" strokeWidth="0.75" />
            <text
              x="10"
              y="-5"
              fill="#C6A16A"
              fontSize="6"
              fontFamily="var(--font-inter), sans-serif"
              letterSpacing="0.1em"
            >
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function TopoContoursBottomRight() {
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-0 right-0 w-[380px] lg:w-[520px] h-[300px] pointer-events-none select-none overflow-hidden"
      style={{ opacity: 0.14 }}
    >
      <svg viewBox="0 0 540 320" fill="none" className="w-full h-full">
        {[
          "M 560,300 C 455,290 395,246 365,190 C 335,134 352,80 406,36",
          "M 560,262 C 472,252 418,215 392,166 C 365,118 382,72 430,34",
          "M 560,222 C 480,212 435,183 412,142 C 389,101 406,64 448,30",
          "M 360,320 C 342,265 358,210 405,165 C 452,120 520,100 560,100",
        ].map((d, i) => (
          <path key={i} d={d} stroke="#C6A16A" strokeWidth={i === 0 ? 1 : 0.65} />
        ))}
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   LEFT MAP MEASUREMENT RULER
   Rendered only on large screens. Pure SVG for precision.
═══════════════════════════════════════════════════════════════════════ */
function LeftRuler() {
  const labels = ["01.200", "02.400", "03.600", "04.800", "06.000"];
  return (
    <div
      aria-hidden="true"
      className="hidden xl:block absolute left-5 top-28 bottom-28 w-6 pointer-events-none select-none"
      style={{ opacity: 0.22 }}
    >
      <svg
        width="24"
        height="100%"
        viewBox="0 0 24 600"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Spine */}
        <line x1="6" y1="0" x2="6" y2="600" stroke="#C6A16A" strokeWidth="0.75" />
        {/* Ticks */}
        {Array.from({ length: 61 }).map((_, i) => {
          const y = (i / 60) * 600;
          const isMajor = i % 12 === 0;
          const isMid = i % 6 === 0 && !isMajor;
          return (
            <g key={i}>
              <line
                x1="6"
                y1={y}
                x2={6 + (isMajor ? 14 : isMid ? 9 : 5)}
                y2={y}
                stroke="#C6A16A"
                strokeWidth={isMajor ? 1 : 0.65}
              />
              {isMajor && i > 0 && (
                <text
                  x="22"
                  y={y + 3}
                  fill="#C6A16A"
                  fontSize="6"
                  fontFamily="var(--font-inter), monospace"
                  letterSpacing="0.08em"
                  textAnchor="middle"
                  transform={`rotate(-90, 22, ${y})`}
                >
                  {labels[i / 12 - 1] ?? ""}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   EXPEDITION ROUTE
   Drawn as a fixed-position SVG using percentage-based layout.
   preserveAspectRatio="xMidYMid meet" keeps proportions stable.
   The route is decorative — it does not convey data dependency.
═══════════════════════════════════════════════════════════════════════ */
function ExpeditionRoute() {
  return (
    <svg
      viewBox="0 0 1000 1800"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
      style={{ opacity: 0.32 }}
    >
      <defs>
        <radialGradient id="wpGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D6BD91" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#D6BD91" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Primary winding route */}
      <path
        d={[
          "M 880,30",
          "C 820,110 710,165 580,180",
          "C 410,200 260,218 155,255",
          "C 68,288 48,355 50,435",
          "C 52,528 48,604 72,700",
          "C 102,814 192,848 308,872",
          "C 426,896 500,918 528,975",
          "C 562,1042 548,1116 508,1175",
          "C 455,1252 414,1292 440,1365",
          "C 464,1434 530,1472 548,1548",
        ].join(" ")}
        fill="none"
        stroke="#D6BD91"
        strokeWidth="1.6"
        strokeDasharray="8 6"
        strokeLinecap="round"
      />

      {/* Waypoints with glow rings */}
      {[
        { cx: 580, cy: 180 },
        { cx: 50, cy: 435, crimson: true },
        { cx: 72, cy: 700 },
        { cx: 528, cy: 975, large: true },
        { cx: 508, cy: 1175, crimson: true },
        { cx: 440, cy: 1365 },
      ].map(({ cx, cy, crimson, large }, i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={large ? 14 : 11} fill="url(#wpGlow)" />
          <circle
            cx={cx}
            cy={cy}
            r={large ? 5 : 3.5}
            fill={crimson ? "#9F3025" : "#17100D"}
            stroke="#D6BD91"
            strokeWidth="1.4"
          />
        </g>
      ))}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   ARCHITECTURE DIAGRAM — API MONITORING SYSTEM
   Accurate representation of the system topology:
     ┌── [Browser] ──────────────────────┐
     │   Client Requests                  │
     │          ↓                         │
     │  Express API (HTTP/REST)           │
     │      ↓           ↓                 │
     │  Redis Cache  RabbitMQ             │
     │      ↓           ↓                 │
     │ PostgreSQL   Async Event Queue     │
     │                  ↓                 │
     │         Monitoring Dashboard       │
     └────────────────────────────────────┘
   Rendered at viewBox="0 0 500 310" for legibility.
═══════════════════════════════════════════════════════════════════════ */
function ArchitectureDiagram() {
  /* Shared node drawing helper */
  const NODE_H = 40;

  type NodeConfig = {
    x: number;
    y: number;
    w: number;
    label: string;
    sub?: string;
    highlight?: boolean;
  };

  const Node = ({ x, y, w, label, sub, highlight }: NodeConfig) => (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={NODE_H}
        rx="2"
        fill={highlight ? "#221611" : "#1A110D"}
        stroke={highlight ? "#D6BD91" : "#C6A16A"}
        strokeWidth={highlight ? 1.6 : 1.1}
      />
      <text
        x={x + w / 2}
        y={sub ? y + 15 : y + NODE_H / 2 + 4}
        fill="#F0E2C5"
        fontSize={highlight ? 9.5 : 8.5}
        fontFamily="var(--font-inter), sans-serif"
        fontWeight={highlight ? "700" : "600"}
        letterSpacing="0.1em"
        textAnchor="middle"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + 29}
          fill="#C6A16A"
          fontSize="7"
          fontFamily="var(--font-inter), sans-serif"
          letterSpacing="0.06em"
          textAnchor="middle"
        >
          {sub}
        </text>
      )}
    </g>
  );

  return (
    <div
      className="w-full border border-[#C6A16A]/20 rounded-sm"
      style={{
        background: "rgba(13,8,5,0.9)",
        padding: "1.25rem",
      }}
    >
      {/* Field-report header label */}
      <div className="font-inter text-[9px] tracking-[0.22em] text-[#C6A16A]/60 uppercase mb-3 flex items-center gap-2">
        <span className="block w-3 h-px bg-[#C6A16A]/40" />
        SYSTEM ARCHITECTURE — REV. 2.1
        <span className="block flex-1 h-px bg-[#C6A16A]/20" />
      </div>

      <svg
        viewBox="0 0 500 310"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto select-none"
      >
        <defs>
          <marker
            id="arrowGold"
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="4.5"
            markerHeight="4.5"
            orient="auto"
          >
            <path d="M0 1 L7 4 L0 7 Z" fill="#C6A16A" />
          </marker>
          <marker
            id="arrowBright"
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="4.5"
            markerHeight="4.5"
            orient="auto"
          >
            <path d="M0 1 L7 4 L0 7 Z" fill="#D6BD91" />
          </marker>
        </defs>

        {/* ── Browser / Client icon (top-center) ── */}
        <g transform="translate(206, 4)">
          <rect x="0" y="0" width="88" height="52" rx="3" fill="#17100D" stroke="#C6A16A" strokeWidth="0.9" />
          <line x1="0" y1="12" x2="88" y2="12" stroke="#C6A16A" strokeWidth="0.75" />
          <circle cx="8" cy="6" r="2" fill="#9F3025" opacity="0.9" />
          <circle cx="16" cy="6" r="2" fill="#C6A16A" opacity="0.7" />
          <circle cx="24" cy="6" r="2" fill="#8A7A68" opacity="0.6" />
          {/* Screen content lines */}
          <line x1="10" y1="20" x2="78" y2="20" stroke="#C6A16A" strokeWidth="0.5" opacity="0.4" />
          <line x1="10" y1="27" x2="60" y2="27" stroke="#C6A16A" strokeWidth="0.5" opacity="0.3" />
          <line x1="10" y1="34" x2="70" y2="34" stroke="#C6A16A" strokeWidth="0.5" opacity="0.25" />
          <text x="44" y="47" fill="#C6A16A" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.14em" textAnchor="middle" opacity="0.7">CLIENT</text>
          {/* Down arrow to Express */}
          <line x1="44" y1="52" x2="44" y2="68" stroke="#D6BD91" strokeWidth="1.2" markerEnd="url(#arrowBright)" />
        </g>

        {/* ── Row 1: Express API (highlighted center node) ── */}
        <Node x={160} y={72} w={180} label="EXPRESS API" sub="HTTP / REST · Node.js" highlight />

        {/* ── Split: Redis (left) and RabbitMQ (right) ── */}
        {/* Left branch connector */}
        <path
          d="M 215,112 L 215,145 L 108,145 L 108,162"
          stroke="#C6A16A"
          strokeWidth="1.1"
          fill="none"
          markerEnd="url(#arrowGold)"
        />
        {/* Right branch connector */}
        <path
          d="M 295,112 L 295,145 L 390,145 L 390,162"
          stroke="#C6A16A"
          strokeWidth="1.1"
          fill="none"
          markerEnd="url(#arrowGold)"
        />
        {/* Branch label */}
        <text x="250" y="140" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.08em" textAnchor="middle">sync / async split</text>

        {/* ── Row 2: Redis Cache (left) + RabbitMQ (right) ── */}
        <Node x={60} y={162} w={96} label="REDIS CACHE" />
        <Node x={344} y={162} w={96} label="RABBITMQ" />

        {/* ── Redis → PostgreSQL ── */}
        <line x1="108" y1="202" x2="108" y2="224" stroke="#C6A16A" strokeWidth="1.1" markerEnd="url(#arrowGold)" />

        {/* ── RabbitMQ → Async Event Queue ── */}
        <line x1="392" y1="202" x2="392" y2="224" stroke="#C6A16A" strokeWidth="1.1" markerEnd="url(#arrowGold)" />

        {/* ── Row 3: PostgreSQL (left) + Async Event Queue (right) ── */}
        {/* PostgreSQL node with cylinder motif */}
        <g>
          <rect x="52" y="224" width="112" height="40" rx="2" fill="#1A110D" stroke="#C6A16A" strokeWidth="1.1" />
          {/* Cylinder top ellipse */}
          <ellipse cx="108" cy="224" rx="22" ry="5" fill="#221611" stroke="#C6A16A" strokeWidth="0.9" />
          <text x="108" y="249" fill="#F0E2C5" fontSize="8" fontFamily="var(--font-inter), sans-serif" fontWeight="600" letterSpacing="0.1em" textAnchor="middle">POSTGRESQL</text>
        </g>

        <Node x={336} y={224} w={112} label="ASYNC QUEUE" sub="Event Processing" />

        {/* ── Async Queue → Monitoring Dashboard ── */}
        <line x1="392" y1="264" x2="392" y2="282" stroke="#D6BD91" strokeWidth="1.2" markerEnd="url(#arrowBright)" />
        {/* Cross-line: Queue → Dashboard (centered below) */}
        <path
          d="M 392,282 L 392,290 L 250,290 L 250,282"
          stroke="#D6BD91"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#arrowBright)"
        />

        {/* ── Monitoring Dashboard (bottom-center, prominent) ── */}
        <Node x={160} y={270} w={180} label="MONITORING DASHBOARD" highlight />

        {/* Activity pulse dots on connections */}
        <circle cx="250" cy="112" r="2.5" fill="#9F3025" />
        <circle cx="108" cy="145" r="2" fill="#C6A16A" opacity="0.7" />
        <circle cx="392" cy="145" r="2" fill="#C6A16A" opacity="0.7" />
      </svg>

      {/* Legend row */}
      <div className="flex items-center gap-6 mt-3 pt-3 border-t border-[#C6A16A]/12">
        {[
          { color: "#D6BD91", label: "Primary path" },
          { color: "#C6A16A", label: "Secondary path" },
          { color: "#9F3025", label: "Active node" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span
              className="block w-5 h-px"
              style={{ background: color }}
            />
            <span
              className="font-inter text-[9px] tracking-wider uppercase"
              style={{ color: "#8A7A68" }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   RAZORPAY-LOCAL DIAGRAM
   Accurate: App (Razorpay SDK) → Local Emulator :4000
   Test Controls → Force success/fail + Chaos (delay/drop/duplicate)
   Local Emulator → Signed Webhook (HMAC-SHA256) → App Webhook Handler
═══════════════════════════════════════════════════════════════════════ */
function RazorpayDiagram() {
  return (
    <div
      className="w-full border border-[#C6A16A]/20 rounded-sm mt-6"
      style={{ background: "rgba(13,8,5,0.9)", padding: "1rem 1.1rem" }}
    >
      <div className="font-inter text-[9px] tracking-[0.22em] text-[#C6A16A]/60 uppercase mb-3 flex items-center gap-2">
        <span className="block w-3 h-px bg-[#C6A16A]/40" />
        EMULATOR FLOW — offline · &lt;5ms
        <span className="block flex-1 h-px bg-[#C6A16A]/20" />
      </div>

      <svg
        viewBox="0 0 480 190"
        fill="none"
        className="w-full h-auto select-none"
      >
        <defs>
          <marker id="rzpA" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 1 L7 4 L0 7 Z" fill="#C6A16A" />
          </marker>
          <marker id="rzpAcrimson" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 1 L7 4 L0 7 Z" fill="#9F3025" />
          </marker>
        </defs>

        {/* APP CLIENT */}
        <g>
          <rect x="8" y="20" width="96" height="52" rx="2" fill="#1A110D" stroke="#C6A16A" strokeWidth="1" />
          <text x="56" y="40" fill="#F0E2C5" fontSize="8.5" fontFamily="var(--font-inter), sans-serif" fontWeight="600" letterSpacing="0.08em" textAnchor="middle">APP CLIENT</text>
          <text x="56" y="53" fill="#8A7A68" fontSize="7" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.06em" textAnchor="middle">Razorpay SDK</text>
          <text x="56" y="65" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.05em" textAnchor="middle">real HTTP calls</text>
        </g>

        {/* Arrow + POST label */}
        <line x1="104" y1="46" x2="152" y2="46" stroke="#C6A16A" strokeWidth="1.1" markerEnd="url(#rzpA)" />
        <text x="128" y="39" fill="#C6A16A" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.04em" textAnchor="middle">POST /orders</text>
        <text x="128" y="52" fill="#8A7A68" fontSize="6" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.04em" textAnchor="middle">GET /payments</text>

        {/* RAZORPAY-LOCAL EMULATOR (central, highlighted) */}
        <g>
          <rect x="156" y="8" width="156" height="76" rx="2" fill="#221611" stroke="#D6BD91" strokeWidth="1.5" />
          <text x="234" y="30" fill="#F0E2C5" fontSize="9.5" fontFamily="var(--font-inter), sans-serif" fontWeight="700" letterSpacing="0.08em" textAnchor="middle">RAZORPAY-LOCAL</text>
          <text x="234" y="44" fill="#C6A16A" fontSize="7.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.07em" textAnchor="middle">HTTP Emulator · :4000</text>
          <line x1="166" y1="52" x2="302" y2="52" stroke="#C6A16A" strokeWidth="0.5" opacity="0.3" />
          <text x="234" y="66" fill="#9F3025" fontSize="7" fontFamily="var(--font-inter), sans-serif" fontWeight="600" letterSpacing="0.05em" textAnchor="middle">offline · no API keys · &lt;5ms</text>
          <text x="234" y="77" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.04em" textAnchor="middle">compatible Razorpay schema</text>
        </g>

        {/* CHAOS / TEST CONTROLS (top-right, dashed crimson) */}
        <g>
          <rect x="334" y="8" width="138" height="76" rx="2" fill="#17100D" stroke="#9F3025" strokeWidth="1" strokeDasharray="4 2.5" />
          <text x="403" y="28" fill="#9F3025" fontSize="8" fontFamily="var(--font-inter), sans-serif" fontWeight="700" letterSpacing="0.09em" textAnchor="middle">CHAOS CONTROLS</text>
          <line x1="344" y1="35" x2="462" y2="35" stroke="#9F3025" strokeWidth="0.5" opacity="0.3" />
          <text x="403" y="49" fill="#8A7A68" fontSize="7" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.05em" textAnchor="middle">DELAY · DROP</text>
          <text x="403" y="61" fill="#8A7A68" fontSize="7" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.05em" textAnchor="middle">DUPLICATE · OOO</text>
          <text x="403" y="74" fill="#C6A16A" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.04em" textAnchor="middle">fault injection API</text>
        </g>

        {/* Emulator ↔ Chaos bidirectional */}
        <line x1="312" y1="46" x2="330" y2="46" stroke="#9F3025" strokeWidth="1" strokeDasharray="2.5 2" markerEnd="url(#rzpAcrimson)" />

        {/* Emulator → Webhook Dispatch */}
        <line x1="234" y1="84" x2="234" y2="118" stroke="#D6BD91" strokeWidth="1.2" markerEnd="url(#rzpA)" />

        {/* SIGNED WEBHOOK DISPATCH */}
        <g>
          <rect x="90" y="118" width="288" height="58" rx="2" fill="#1A110D" stroke="#C6A16A" strokeWidth="1" />
          {/* Lock icon */}
          <g transform="translate(108, 136)">
            <circle cx="0" cy="-4" r="6" fill="none" stroke="#C6A16A" strokeWidth="1" />
            <rect x="-7" y="0" width="14" height="10" rx="1" fill="#221611" stroke="#C6A16A" strokeWidth="1" />
            <circle cx="0" cy="5" r="1.5" fill="#C6A16A" />
          </g>
          <text x="234" y="136" fill="#F0E2C5" fontSize="8" fontFamily="var(--font-inter), sans-serif" fontWeight="600" letterSpacing="0.07em" textAnchor="middle">SIGNED WEBHOOK DISPATCH</text>
          <text x="234" y="150" fill="#C6A16A" fontSize="7" fontFamily="var(--font-mono), monospace" letterSpacing="0.04em" textAnchor="middle">X-Razorpay-Signature: HMAC-SHA256</text>
          <text x="234" y="165" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.05em" textAnchor="middle">payment.captured · payment.failed · order.paid</text>
        </g>

        {/* Webhook → back to App Client */}
        <path
          d="M 90,147 L 56,147 L 56,72"
          stroke="#C6A16A"
          strokeWidth="1"
          strokeDasharray="4 3"
          fill="none"
          markerEnd="url(#rzpA)"
        />
        <text x="40" y="115" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.05em" textAnchor="middle" transform="rotate(-90, 40, 115)">webhook handler</text>
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   BOOKKARO TICKET & QR ILLUSTRATION
   Vintage stamped event ticket with perforated stub and proper QR pattern.
   Fixed: QR text brought inside viewBox, container properly sized.
═══════════════════════════════════════════════════════════════════════ */
function BookKaroIllustration() {
  return (
    <div
      className="w-full border border-[#C6A16A]/20 rounded-sm mt-6"
      style={{ background: "rgba(13,8,5,0.9)", padding: "1rem 1.1rem" }}
    >
      <div className="font-inter text-[9px] tracking-[0.22em] text-[#C6A16A]/60 uppercase mb-3 flex items-center gap-2">
        <span className="block w-3 h-px bg-[#C6A16A]/40" />
        EVENT BOOKING FLOW
        <span className="block flex-1 h-px bg-[#C6A16A]/20" />
      </div>

      <svg
        viewBox="0 0 480 175"
        fill="none"
        className="w-full h-auto select-none"
      >
        {/* ── Ticket Body ── */}
        <g transform="translate(8, 10)">
          {/* Outer ticket shape with scalloped notches */}
          <path
            d={[
              "M 12,0",
              "L 268,0",
              "C 268,14 280,22 280,36",
              "C 280,50 268,58 268,72",
              "C 268,86 280,94 280,108",
              "C 280,122 268,130 268,144",
              "L 12,144",
              "C 12,130 0,122 0,108",
              "C 0,94 12,86 12,72",
              "C 12,58 0,50 0,36",
              "C 0,22 12,14 12,0 Z",
            ].join(" ")}
            fill="#1E140F"
            stroke="#C6A16A"
            strokeWidth="1.3"
          />

          {/* Perforation line */}
          <line x1="78" y1="0" x2="78" y2="144" stroke="#C6A16A" strokeWidth="1" strokeDasharray="4.5 4.5" opacity="0.7" />
          <circle cx="78" cy="0" r="6" fill="#130C09" stroke="#C6A16A" strokeWidth="1" />
          <circle cx="78" cy="144" r="6" fill="#130C09" stroke="#C6A16A" strokeWidth="1" />

          {/* Stub — left of perforation */}
          <g transform="translate(10, 16)">
            <text x="29" y="14" fill="#C6A16A" fontSize="7.5" fontFamily="var(--font-rye), serif" letterSpacing="0.14em" textAnchor="middle">ADMIT</text>
            <text x="29" y="28" fill="#F0E2C5" fontSize="10" fontFamily="var(--font-rye), serif" letterSpacing="0.1em" textAnchor="middle">ONE</text>
            {/* Barcode */}
            <g transform="translate(5, 38)">
              {[0, 3.5, 7, 11, 15.5, 20, 23, 27.5, 32, 36, 40].map((x, i) => (
                <line key={i} x1={x} y1="0" x2={x} y2="52" stroke="#D6BD91" strokeWidth={[1.5, 0.7, 2, 0.8, 1.6, 2.5, 0.9, 1.4, 2, 0.7, 1.2][i]} />
              ))}
            </g>
            <text x="29" y="104" fill="#8A7A68" fontSize="6" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.06em" textAnchor="middle">#BK-8849</text>
          </g>

          {/* Main Ticket Content — right of perforation */}
          <g transform="translate(90, 14)">
            <text x="0" y="12" fill="#C6A16A" fontSize="7.5" fontFamily="var(--font-inter), sans-serif" fontWeight="600" letterSpacing="0.2em">BOOKKARO EVENTS</text>
            <text x="0" y="31" fill="#F0E2C5" fontSize="14" fontFamily="var(--font-rye), serif" letterSpacing="0.04em">LIVE EVENT PASS</text>
            <text x="0" y="46" fill="#8A7A68" fontSize="7" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.09em">SECTION: MAIN · ROW F · SEAT 12</text>

            <line x1="0" y1="55" x2="162" y2="55" stroke="#C6A16A" strokeWidth="0.6" opacity="0.35" />

            <text x="0" y="68" fill="#C6A16A" fontSize="7" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.1em">RAZORPAY VERIFIED</text>
            <circle cx="104" cy="64" r="3.5" fill="#9F3025" />
            <text x="0" y="82" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.07em">txn_QzP8kR2mXv · 20 Nov 2026</text>

            <line x1="0" y1="92" x2="162" y2="92" stroke="#C6A16A" strokeWidth="0.6" opacity="0.25" />

            <text x="0" y="104" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.07em">React · Vite · Node.js · MongoDB</text>
            <text x="0" y="116" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.07em">Express · Razorpay Webhooks</text>
          </g>
        </g>

        {/* ── QR Code block (right of ticket) ── */}
        <g transform="translate(306, 10)">
          <rect x="0" y="0" width="162" height="155" rx="2" fill="#1A110D" stroke="#C6A16A" strokeWidth="1.1" />

          {/* Finder: TL */}
          <rect x="12" y="12" width="30" height="30" fill="none" stroke="#D6BD91" strokeWidth="2" />
          <rect x="18" y="18" width="18" height="18" fill="#D6BD91" />

          {/* Finder: TR */}
          <rect x="120" y="12" width="30" height="30" fill="none" stroke="#D6BD91" strokeWidth="2" />
          <rect x="126" y="18" width="18" height="18" fill="#D6BD91" />

          {/* Finder: BL */}
          <rect x="12" y="112" width="30" height="30" fill="none" stroke="#D6BD91" strokeWidth="2" />
          <rect x="18" y="118" width="18" height="18" fill="#D6BD91" />

          {/* Data modules */}
          <g fill="#C6A16A" opacity="0.82">
            {[
              [54,12],[66,12],[78,12],[54,24],[78,24],
              [54,36],[66,36],
              [12,54],[24,54],[36,54],[12,66],[36,66],[12,78],
              [66,54],[78,54],[90,54],[66,66],[90,66],[66,78],[78,78],[90,78],
              [102,54],[114,54],[102,66],[114,66],[102,78],
              [54,54],[42,54],[42,66],[42,78],[54,78],[54,66],
              [54,90],[66,90],[90,90],[102,90],[114,90],[126,90],[138,90],
              [54,102],[78,102],[114,102],[126,102],
              [54,114],[66,114],[78,114],[90,114],[102,114],[114,114],
              [54,126],[90,126],[114,126],[138,126],
              [54,138],[66,138],[90,138],[102,138],[114,138],[126,138],
            ].map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="10" height="10" />
            ))}
            {/* Crimson accent module (center-ish) */}
            <rect x="66" y="66" width="10" height="10" fill="#9F3025" />
          </g>

          {/* Label below QR */}
          <text x="81" y="150" fill="#C6A16A" fontSize="7" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.14em" textAnchor="middle">SCAN E-TICKET</text>
        </g>
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   ROOMGI CARTOGRAPHIC MAP
   Search-radius radar, property pins, route paths, annotations.
   More detail: grid lines, elevation marks, additional markers.
═══════════════════════════════════════════════════════════════════════ */
function RoomGiMap() {
  return (
    <div
      className="w-full border border-[#C6A16A]/20 rounded-sm"
      style={{ background: "rgba(13,8,5,0.95)", padding: "1.1rem 1.25rem" }}
    >
      <div className="font-inter text-[9px] tracking-[0.22em] text-[#C6A16A]/60 uppercase mb-3 flex items-center gap-2">
        <span className="block w-3 h-px bg-[#C6A16A]/40" />
        PROPERTY DISCOVERY MAP
        <span className="block flex-1 h-px bg-[#C6A16A]/20" />
      </div>

      <svg
        viewBox="0 0 480 290"
        fill="none"
        className="w-full h-auto select-none"
      >
        <defs>
          <radialGradient id="rmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C6A16A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#C6A16A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="rmGlow2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9F3025" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#9F3025" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── Map grid (Cartesian) ── */}
        {[80, 160, 240, 320, 400].map((x) => (
          <line key={`vg${x}`} x1={x} y1="10" x2={x} y2="280" stroke="#C6A16A" strokeWidth="0.35" opacity="0.18" />
        ))}
        {[55, 110, 165, 220, 275].map((y) => (
          <line key={`hg${y}`} x1="20" y1={y} x2="460" y2={y} stroke="#C6A16A" strokeWidth="0.35" opacity="0.18" />
        ))}

        {/* Compass rose (top-right) */}
        <g transform="translate(434, 36)">
          {[["N", 0, -16], ["S", 0, 20], ["E", 20, 4], ["W", -18, 4]].map(([dir, dx, dy]) => (
            <text
              key={String(dir)}
              x={Number(dx)}
              y={Number(dy)}
              fill="#C6A16A"
              fontSize="7.5"
              fontFamily="var(--font-inter), sans-serif"
              fontWeight="600"
              textAnchor="middle"
              opacity="0.7"
            >
              {dir}
            </text>
          ))}
          <line x1="0" y1="-10" x2="0" y2="10" stroke="#C6A16A" strokeWidth="0.75" opacity="0.5" />
          <line x1="-10" y1="0" x2="10" y2="0" stroke="#C6A16A" strokeWidth="0.75" opacity="0.5" />
        </g>

        {/* ── Concentric search radius rings ── */}
        <circle cx="240" cy="150" r="118" fill="none" stroke="#C6A16A" strokeWidth="1" strokeDasharray="6 5" opacity="0.3" />
        <circle cx="240" cy="150" r="88" fill="url(#rmGlow)" stroke="#C6A16A" strokeWidth="1.1" opacity="0.55" />
        <circle cx="240" cy="150" r="58" fill="none" stroke="#D6BD91" strokeWidth="1.4" opacity="0.65" />
        <circle cx="240" cy="150" r="30" fill="none" stroke="#C6A16A" strokeWidth="1" opacity="0.45" />

        {/* Radius labels */}
        <text x="240" y="26" fill="#C6A16A" fontSize="7.5" fontFamily="var(--font-cormorant), serif" fontStyle="italic" textAnchor="middle" opacity="0.7">Search radius</text>
        <line x1="240" y1="30" x2="240" y2="34" stroke="#C6A16A" strokeWidth="0.75" opacity="0.5" />
        <text x="308" y="109" fill="#C6A16A" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.07em" opacity="0.5">5 km</text>
        <text x="316" y="125" fill="#C6A16A" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.07em" opacity="0.4">3 km</text>
        <text x="288" y="135" fill="#C6A16A" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.07em" opacity="0.35">1 km</text>

        {/* ── Connecting route paths ── */}
        <path d="M 70,222 C 136,205 185,172 240,150 C 295,128 348,100 408,62" fill="none" stroke="#D6BD91" strokeWidth="1.3" strokeDasharray="5 3" opacity="0.55" />
        <path d="M 128,72 C 180,95 212,120 240,150 C 275,186 312,208 388,230" fill="none" stroke="#C6A16A" strokeWidth="1" opacity="0.4" />
        <path d="M 50,110 C 120,118 180,134 240,150" fill="none" stroke="#C6A16A" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.3" />

        {/* Route label */}
        <text x="92" y="237" fill="#C6A16A" fontSize="7.5" fontFamily="var(--font-cormorant), serif" fontStyle="italic" opacity="0.65">Routes</text>
        <line x1="124" y1="232" x2="140" y2="224" stroke="#C6A16A" strokeWidth="0.65" opacity="0.5" />

        {/* ── Centre discovery pin ── */}
        <g transform="translate(240, 150)">
          <circle cx="0" cy="0" r="20" fill="url(#rmGlow2)" />
          <circle cx="0" cy="0" r="9" fill="#9F3025" stroke="#F0E2C5" strokeWidth="1.6" />
          <circle cx="0" cy="0" r="3" fill="#F0E2C5" />
          <circle cx="0" cy="0" r="15" fill="none" stroke="#9F3025" strokeWidth="0.9" strokeDasharray="2.5 2.5" />
        </g>

        {/* ── Property marker helper ── */}
        {[
          { x: 296, y: 90, label: "Property", crimson: false },
          { x: 170, y: 108, label: "Property", crimson: false },
          { x: 316, y: 196, label: "Property", crimson: true },
          { x: 158, y: 194, label: "Property", crimson: false },
          { x: 358, y: 136, crimson: true },
          { x: 100, y: 170, crimson: false },
        ].map(({ x, y, label, crimson }, i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <path
              d="M 0,-12 C -5,-12 -8,-8 -8,-4 C -8,2 0,12 0,12 C 0,12 8,2 8,-4 C 8,-8 5,-12 0,-12 Z"
              fill="#1E140F"
              stroke={crimson ? "#9F3025" : "#C6A16A"}
              strokeWidth="1.2"
            />
            <circle cx="0" cy="-4" r="2.5" fill={crimson ? "#9F3025" : "#C6A16A"} />
            {label && (
              <text
                x="12"
                y="-3"
                fill="#C6A16A"
                fontSize="7"
                fontFamily="var(--font-cormorant), serif"
                fontStyle="italic"
                opacity="0.75"
              >
                {label}
              </text>
            )}
          </g>
        ))}

        {/* ── Coordinate overlay ── */}
        <text x="240" y="175" fill="#8A7A68" fontSize="6.5" fontFamily="var(--font-inter), sans-serif" letterSpacing="0.09em" textAnchor="middle" opacity="0.6">
          18.5204° N · 73.8567° E
        </text>

        {/* Frame marks at corners */}
        {[[20, 15], [460, 15], [20, 278], [460, 278]].map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y} x2={x + (i % 2 === 0 ? 8 : -8)} y2={y} stroke="#C6A16A" strokeWidth="0.75" opacity="0.4" />
            <line x1={x} y1={y} x2={x} y2={y + (i < 2 ? 8 : -8)} stroke="#C6A16A" strokeWidth="0.75" opacity="0.4" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   PROJECT NUMBER BADGE
   Large numeral styled as a field-report entry number.
═══════════════════════════════════════════════════════════════════════ */
function ProjectNum({ n }: { n: string }) {
  return (
    <div className="font-rye text-[#C6A16A]/50 text-lg tracking-[0.14em] mb-1 select-none">
      {n} —
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   PROJECT LINK WRAPPER
   Provides hover state management for title color + arrow reveal.
═══════════════════════════════════════════════════════════════════════ */
function ProjectLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group/pl block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D6BD91] rounded"
    >
      {children}
    </a>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   EDITORIAL ACTION LINKS (LIVE DEMO & SOURCE CODE)
═══════════════════════════════════════════════════════════════════════ */
function GithubIcon({ size = 12, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ProjectActions({
  demoUrl,
  repoUrl,
}: {
  demoUrl?: string;
  repoUrl: string;
}) {
  return (
    <div className="flex items-center gap-3 mt-3.5 mb-1 select-none">
      {demoUrl && (
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/act inline-flex items-center gap-1.5 font-inter text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F0E2C5] hover:text-[#9F3025] transition-colors duration-200"
          aria-label="Open live demo in new tab"
        >
          <ExternalLink
            size={12}
            className="text-[#C6A16A] group-hover/act:text-[#9F3025] transition-colors duration-200 shrink-0"
            aria-hidden="true"
          />
          <span className="border-b border-transparent group-hover/act:border-[#9F3025]/60 transition-colors duration-200">
            Live Demo
          </span>
        </a>
      )}
      {demoUrl && (
        <span className="text-[#C6A16A]/35 text-[10px] select-none font-serif" aria-hidden="true">
          /
        </span>
      )}
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group/act inline-flex items-center gap-1.5 font-inter text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C6A16A] hover:text-[#F0E2C5] transition-colors duration-200"
        aria-label="View source code on GitHub in new tab"
      >
        <GithubIcon
          size={12}
          className="text-[#C6A16A] group-hover/act:text-[#F0E2C5] transition-colors duration-200 shrink-0"
        />
        <span className="border-b border-transparent group-hover/act:border-[#F0E2C5]/60 transition-colors duration-200">
          Source Code
        </span>
      </a>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════════════════════ */
export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px 0px" });

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-label="The Frontier of Things I've Built — Projects"
      className="relative w-full overflow-hidden"
      style={{ background: "var(--bg-deep)", paddingBottom: "4rem" }}
    >
      {/* ── Cartographic background layer ── */}
      <TopoContoursTopRight />
      <TopoContoursBottomRight />
      <LeftRuler />
      <ExpeditionRoute />

      {/* ── Main content ── */}
      <div
        className="max-w-7xl mx-auto relative z-10"
        style={{ padding: "7rem 1.5rem 0" }}
      >
        {/* ════════════════════════════════════════════════════════
            1 — SECTION OPENING
        ════════════════════════════════════════════════════════ */}
        <div className="mb-20 sm:mb-28">
          {/* Chapter label — with flanking gold lines */}
          <motion.div
            variants={fadeIn(0)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex items-center gap-3 mb-7"
          >
            <span
              className="hidden sm:block h-px w-10 shrink-0"
              style={{ background: "linear-gradient(to right, transparent, #C6A16A)" }}
            />
            <span
              className="font-rye text-[10px] sm:text-[11px] tracking-[0.3em] uppercase select-none"
              style={{ color: "#C6A16A", opacity: 0.8 }}
            >
              CHAPTER III / THE WORKS
            </span>
            <span
              className="h-px flex-1 max-w-[80px] shrink-0"
              style={{ background: "linear-gradient(to right, #C6A16A, transparent)" }}
            />
          </motion.div>

          {/* Giant editorial heading */}
          <motion.h2
            variants={fadeUp(0.08, 36)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="font-rye leading-[1.04] tracking-tight"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.75rem)",
              color: "#F0E2C5",
            }}
          >
            THE FRONTIER
            <br />
            OF THINGS I&apos;VE{" "}
            <span style={{ color: "#9F3025" }}>BUILT.</span>
          </motion.h2>

          {/* Introductory text — Cormorant below heading */}
          <motion.p
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="font-cormorant mt-6 max-w-xl leading-relaxed"
            style={{
              fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
              color: "rgba(240,226,197,0.78)",
            }}
          >
            Every idea begins somewhere. These are the things I&apos;ve brought to
            life through curiosity, experimentation and a little stubbornness.
          </motion.p>
        </div>

        {/* ════════════════════════════════════════════════════════
            2 — FEATURED PROJECT 01 — API MONITORING SYSTEM
            Resembles a field-report card with internal zones.
        ════════════════════════════════════════════════════════ */}
        <motion.article
          variants={fadeUp(0.28)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative overflow-hidden"
          aria-label="Project: API Monitoring System"
          style={{
            background: "linear-gradient(150deg, #1E1409 0%, #17100D 60%, #130C09 100%)",
            border: "1px solid rgba(198,161,106,0.3)",
          }}
        >
          {/* Corner survey marks */}
          {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map(
            (pos, i) => (
              <span
                key={i}
                className={`absolute ${pos} w-4 h-4 pointer-events-none`}
                style={{
                  borderTop: i < 2 ? "1.5px solid rgba(198,161,106,0.6)" : "none",
                  borderBottom: i >= 2 ? "1.5px solid rgba(198,161,106,0.6)" : "none",
                  borderLeft: i % 2 === 0 ? "1.5px solid rgba(198,161,106,0.6)" : "none",
                  borderRight: i % 2 === 1 ? "1.5px solid rgba(198,161,106,0.6)" : "none",
                }}
              />
            )
          )}

          {/* Top field-report label bar */}
          <div
            className="flex items-center gap-3 px-6 sm:px-8 md:px-10 py-3"
            style={{
              borderBottom: "1px solid rgba(198,161,106,0.14)",
              background: "rgba(0,0,0,0.25)",
            }}
          >
            <span
              className="font-inter text-[9px] tracking-[0.26em] uppercase"
              style={{ color: "#C6A16A", opacity: 0.7 }}
            >
              FIELD REPORT · 01
            </span>
            <span className="h-px flex-1" style={{ background: "rgba(198,161,106,0.18)" }} />
            <span
              className="font-inter text-[9px] tracking-[0.2em] uppercase"
              style={{ color: "#8A7A68" }}
            >
              BACKEND ENGINEERING / DISTRIBUTED SYSTEMS
            </span>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 md:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">

              {/* ── Left column: identity, description, metrics, stack ── */}
              <div className="flex flex-col">
                <ProjectLink
                  href="https://api-monitoring-system-sigma.vercel.app/"
                  label="Open API Monitoring System Live Demo"
                >
                  <div className="font-rye text-[#C6A16A]/55 text-xl tracking-[0.12em] mb-2">
                    01 —
                  </div>
                  <h3
                    className="font-rye text-[#F0E2C5] leading-[1.05] tracking-tight group-hover/pl:text-[#DEC08A] transition-colors duration-350 flex items-start gap-3"
                    style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)" }}
                  >
                    <span>
                      API MONITORING
                      <br />
                      SYSTEM
                    </span>
                    <ArrowUpRight
                      size={22}
                      className="opacity-0 translate-y-1 -translate-x-1 group-hover/pl:opacity-70 group-hover/pl:translate-y-0 group-hover/pl:translate-x-0 transition-all duration-300 text-[#C6A16A] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                  </h3>
                </ProjectLink>

                <p
                  className="font-cormorant mt-5 leading-relaxed"
                  style={{
                    fontSize: "clamp(1rem, 1.6vw, 1.15rem)",
                    color: "rgba(240,226,197,0.82)",
                  }}
                >
                  A platform built to monitor API health, measure endpoint
                  performance and process events asynchronously.
                </p>

                <ProjectActions
                  demoUrl="https://api-monitoring-system-sigma.vercel.app/"
                  repoUrl="https://github.com/utkarsh636-developer/api-monitoring-system"
                />

                {/* Metrics — visual prominence */}
                <div
                  className="grid grid-cols-3 gap-4 mt-8 pt-7"
                  style={{ borderTop: "1px solid rgba(198,161,106,0.14)" }}
                >
                  {[
                    { value: "646", unit: "", label: "REQ / SEC" },
                    { value: "15.6", unit: "ms", label: "AVG LATENCY" },
                    { value: "0%", unit: "", label: "FAILED REQUESTS" },
                  ].map(({ value, unit, label }) => (
                    <div key={label}>
                      <div className="flex items-baseline gap-0.5">
                        <span
                          className="font-rye text-[#F0E2C5] leading-none"
                          style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}
                        >
                          {value}
                        </span>
                        {unit && (
                          <span
                            className="font-inter text-[#8A7A68] font-medium"
                            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.8rem)" }}
                          >
                            {unit}
                          </span>
                        )}
                      </div>
                      <div
                        className="font-inter font-semibold uppercase tracking-widest mt-1.5"
                        style={{ fontSize: "9px", color: "#8A7A68" }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stack */}
                <div
                  className="font-inter uppercase tracking-[0.17em] mt-6 pt-5"
                  style={{
                    fontSize: "10px",
                    color: "#8A7A68",
                    borderTop: "1px solid rgba(198,161,106,0.1)",
                  }}
                >
                  NODE.JS · TYPESCRIPT · POSTGRESQL · REDIS · RABBITMQ · NEXT.JS
                </div>
              </div>

              {/* ── Right column: Architecture Diagram ── */}
              <div className="flex flex-col justify-center">
                <ArchitectureDiagram />
              </div>
            </div>
          </div>
        </motion.article>

        {/* ════════════════════════════════════════════════════════
            3 — LOWER ROW A: RAZORPAY-LOCAL + BOOKKARO
            Asymmetric: left is heavier with diagram, right is ticket
        ════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mt-24 sm:mt-32">

          {/* ── 02 Razorpay-local ── */}
          <motion.article
            variants={fadeUp(0.36)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col"
            aria-label="Project: Razorpay-local"
          >
            <ProjectLink
              href="https://github.com/utkarsh636-developer/razorpay-local"
              label="View Razorpay-local Source Code on GitHub"
            >
              <ProjectNum n="02" />
              <h3
                className="font-rye text-[#F0E2C5] tracking-tight leading-tight group-hover/pl:text-[#DEC08A] transition-colors duration-350 flex items-center gap-2"
                style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)" }}
              >
                RAZORPAY-LOCAL
                <ArrowUpRight
                  size={18}
                  className="opacity-0 translate-y-1 -translate-x-1 group-hover/pl:opacity-70 group-hover/pl:translate-y-0 group-hover/pl:translate-x-0 transition-all duration-300 text-[#C6A16A] shrink-0"
                  aria-hidden="true"
                />
              </h3>
            </ProjectLink>

            <p
              className="font-inter uppercase tracking-[0.2em] font-semibold mt-2"
              style={{ fontSize: "10px", color: "#C6A16A", opacity: 0.75 }}
            >
              LOCAL PAYMENT API EMULATOR · DEV TOOL
            </p>

            <p
              className="font-cormorant mt-3 leading-relaxed"
              style={{
                fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                color: "rgba(240,226,197,0.80)",
              }}
            >
              Local emulator for the Razorpay API — orders, payments, signed
              webhook dispatch and deterministic chaos fault injection. No network,
              no API keys, response times under 5 ms.
            </p>

            <ProjectActions
              repoUrl="https://github.com/utkarsh636-developer/razorpay-local"
            />

            <p
              className="font-inter mt-3 tracking-wider"
              style={{ fontSize: "10px", color: "#8A7A68" }}
            >
              Node.js · TypeScript · Express · CLI · Vitest · Docker
            </p>

            <RazorpayDiagram />
          </motion.article>

          {/* ── 03 BookKaro ── */}
          <motion.article
            variants={fadeUp(0.44)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col"
            aria-label="Project: BookKaro"
          >
            <ProjectLink
              href="https://bookkaro-frontend.vercel.app/"
              label="Open BookKaro Live Demo"
            >
              <ProjectNum n="03" />
              <h3
                className="font-rye text-[#F0E2C5] tracking-tight leading-tight group-hover/pl:text-[#DEC08A] transition-colors duration-350 flex items-center gap-2"
                style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)" }}
              >
                BOOKKARO
                <ArrowUpRight
                  size={18}
                  className="opacity-0 translate-y-1 -translate-x-1 group-hover/pl:opacity-70 group-hover/pl:translate-y-0 group-hover/pl:translate-x-0 transition-all duration-300 text-[#C6A16A] shrink-0"
                  aria-hidden="true"
                />
              </h3>
            </ProjectLink>

            <p
              className="font-cormorant mt-3 leading-relaxed"
              style={{
                fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                color: "rgba(240,226,197,0.80)",
              }}
            >
              Event booking platform
            </p>

            <ProjectActions
              demoUrl="https://bookkaro-frontend.vercel.app/"
              repoUrl="https://github.com/utkarsh636-developer/bookkaro"
            />

            <p
              className="font-inter mt-2 tracking-wider"
              style={{ fontSize: "10px", color: "#8A7A68" }}
            >
              React · Vite · Tailwind · Node.js · Express · MongoDB · Razorpay
            </p>

            <BookKaroIllustration />
          </motion.article>
        </div>

        {/* ════════════════════════════════════════════════════════
            4 — LOWER ROW B: ROOMGI (left) + MAP (right)
            Wider asymmetric: text is taller, map fills the right.
        ════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mt-24 sm:mt-32 items-center">

          {/* ── 04 RoomGi ── */}
          <motion.article
            variants={fadeUp(0.5)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col"
            aria-label="Project: RoomGi"
          >
            <ProjectLink
              href="https://roomgi-hackathon.vercel.app/"
              label="Open RoomGi Live Demo"
            >
              <ProjectNum n="04" />
              <h3
                className="font-rye text-[#F0E2C5] tracking-tight leading-tight group-hover/pl:text-[#DEC08A] transition-colors duration-350 flex items-center gap-2"
                style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)" }}
              >
                ROOMGI
                <ArrowUpRight
                  size={18}
                  className="opacity-0 translate-y-1 -translate-x-1 group-hover/pl:opacity-70 group-hover/pl:translate-y-0 group-hover/pl:translate-x-0 transition-all duration-300 text-[#C6A16A] shrink-0"
                  aria-hidden="true"
                />
              </h3>
            </ProjectLink>

            <p
              className="font-cormorant mt-3 leading-relaxed"
              style={{
                fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                color: "rgba(240,226,197,0.80)",
              }}
            >
              Property discovery platform
            </p>

            <ProjectActions
              demoUrl="https://roomgi-hackathon.vercel.app/"
              repoUrl="https://github.com/utkarsh636-developer/roomgi"
            />

            <p
              className="font-inter mt-2 tracking-wider"
              style={{ fontSize: "10px", color: "#8A7A68" }}
            >
              React · Node.js · Express · MongoDB · JWT
            </p>
          </motion.article>

          {/* ── Cartographic illustration ── */}
          <motion.div
            variants={fadeUp(0.56)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <RoomGiMap />
          </motion.div>
        </div>

        {/* ════════════════════════════════════════════════════════
            5 — CLOSING
        ════════════════════════════════════════════════════════ */}
        <motion.div
          variants={fadeUp(0.62)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-32 sm:mt-44 flex flex-col items-center text-center"
        >
          {/* Full-width divider */}
          <div
            className="w-full max-w-5xl h-px mb-14"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(198,161,106,0.45) 20%, rgba(198,161,106,0.45) 80%, transparent)",
            }}
          />

          {/* Closing heading */}
          <h3
            className="font-rye text-[#F0E2C5] uppercase tracking-wide leading-tight"
            style={{ fontSize: "clamp(1.5rem, 4.5vw, 3.8rem)" }}
          >
            THE NEXT CHAPTER IS STILL UNWRITTEN.
          </h3>

          {/* Supporting Cormorant line */}
          <p
            className="font-cormorant italic max-w-md mt-4 leading-relaxed"
            style={{
              fontSize: "clamp(1.05rem, 1.8vw, 1.3rem)",
              color: "rgba(240,226,197,0.65)",
            }}
          >
            There&apos;s always another idea waiting to become something real.
          </p>

          {/* Small cartographic note */}
          <p
            className="font-inter uppercase tracking-widest mt-8"
            style={{ fontSize: "9px", color: "rgba(138,122,104,0.5)" }}
          >
            END OF CHAPTER III
          </p>
        </motion.div>
      </div>
    </section>
  );
}
