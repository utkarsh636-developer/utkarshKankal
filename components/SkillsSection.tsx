"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════════════
   ANIMATION PRESETS
   Restrained editorial reveals matching ProjectsSection.
═══════════════════════════════════════════════════════════════════════ */
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease },
  },
});

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.9, delay, ease },
  },
});

/* ═══════════════════════════════════════════════════════════════════════
   BACKGROUND — TOPOGRAPHIC CONTOURS & SIDE SURVEY RULER
   Matches the cartographic atmosphere of ProjectsSection.
═══════════════════════════════════════════════════════════════════════ */
function BackgroundTopoContours() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      style={{ opacity: 0.14 }}
    >
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {[
          "M -80,170 C 160,90 420,250 710,160 C 1000,70 1240,210 1520,120",
          "M -80,210 C 170,130 430,290 720,200 C 1010,110 1250,250 1520,160",
          "M -80,250 C 180,170 440,330 730,240 C 1020,150 1260,290 1520,200",
          "M -80,290 C 190,210 450,370 740,280 C 1030,190 1270,330 1520,240",
          "M 460,-40 C 420,150 310,330 140,510 C -20,680 -80,820 -80,920",
          "M 505,-40 C 465,160 355,340 185,520 C 25,690 -40,830 -40,920",
          "M 550,-40 C 510,170 400,350 230,530 C 70,700 5,840 5,920",
          "M 920,940 C 970,740 1090,590 1260,470 C 1420,355 1490,200 1540,40",
          "M 875,940 C 925,750 1045,600 1215,480 C 1375,365 1445,210 1495,40",
          "M 80,690 C 250,625 400,710 560,645 C 720,580 845,685 1030,610",
          "M 60,735 C 230,670 380,755 540,690 C 700,625 825,730 1010,655",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="#C6A16A"
            strokeWidth={i % 3 === 0 ? 0.9 : 0.55}
          />
        ))}
      </svg>
    </div>
  );
}

function EdgeSurveyRulers() {
  return (
    <>
      {/* Left map measurement ruler — same position & style as ProjectsSection */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute left-5 top-24 bottom-16 w-6 pointer-events-none select-none"
        style={{ opacity: 0.22 }}
      >
        <svg
          width="24"
          height="100%"
          viewBox="0 0 24 600"
          preserveAspectRatio="none"
          fill="none"
        >
          <line x1="6" y1="0" x2="6" y2="600" stroke="#C6A16A" strokeWidth="0.75" />
          {Array.from({ length: 49 }).map((_, i) => {
            const y = (i / 48) * 600;
            const isMajor = i % 12 === 0;
            const isMid = i % 6 === 0 && !isMajor;
            return (
              <line
                key={i}
                x1="6"
                y1={y}
                x2={6 + (isMajor ? 14 : isMid ? 9 : 5)}
                y2={y}
                stroke="#C6A16A"
                strokeWidth={isMajor ? 1 : 0.65}
              />
            );
          })}
        </svg>
      </div>

      {/* Right map measurement ruler */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute right-5 top-24 bottom-16 w-6 pointer-events-none select-none"
        style={{ opacity: 0.22 }}
      >
        <svg
          width="24"
          height="100%"
          viewBox="0 0 24 600"
          preserveAspectRatio="none"
          fill="none"
        >
          <line x1="18" y1="0" x2="18" y2="600" stroke="#C6A16A" strokeWidth="0.75" />
          {Array.from({ length: 49 }).map((_, i) => {
            const y = (i / 48) * 600;
            const isMajor = i % 12 === 0;
            const isMid = i % 6 === 0 && !isMajor;
            return (
              <line
                key={i}
                x1="18"
                y1={y}
                x2={18 - (isMajor ? 14 : isMid ? 9 : 5)}
                y2={y}
                stroke="#C6A16A"
                strokeWidth={isMajor ? 1 : 0.65}
              />
            );
          })}
        </svg>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   SOFTWARE ARCHITECTURE ILLUSTRATION (Left column antique blueprint)
   No enclosing card/background container — sits directly on the canvas.
═══════════════════════════════════════════════════════════════════════ */
function SoftwareArchitectureBlueprint() {
  return (
    <div className="relative w-full select-none pointer-events-none">
      <svg
        viewBox="0 0 390 252"
        fill="none"
        className="w-full h-auto max-h-[245px] xl:max-h-[268px]"
        role="img"
        aria-label="Backend software architecture blueprint showing API Gateway, Application Service Layer, Authentication JWT, Server, PostgreSQL Database, Redis Cache, and RabbitMQ Message Queue"
      >
        <defs>
          <marker
            id="skills-arch-arrow"
            viewBox="0 0 6 6"
            refX="5"
            refY="3"
            markerWidth="4.5"
            markerHeight="4.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 6 3 L 0 6 z" fill="#C6A16A" fillOpacity="0.85" />
          </marker>
        </defs>

        {/* Subtle drafting grid */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`gh-${i}`}
            x1="8"
            y1={20 + i * 28}
            x2="382"
            y2={20 + i * 28}
            stroke="#C6A16A"
            strokeWidth="0.3"
            strokeOpacity="0.1"
          />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`gv-${i}`}
            x1={16 + i * 27}
            y1="14"
            x2={16 + i * 27}
            y2="225"
            stroke="#C6A16A"
            strokeWidth="0.3"
            strokeOpacity="0.08"
          />
        ))}

        {/* Top technical annotation */}
        <text
          x="196"
          y="16"
          fontSize="6"
          fontFamily="var(--font-inter), Inter, sans-serif"
          fontStyle="italic"
          fill="#C6A16A"
          fillOpacity="0.55"
          textAnchor="middle"
          letterSpacing="0.06em"
        >
          system topology · request &amp; event pipeline
        </text>
        <path
          d="M 140,21 L 252,21"
          stroke="#C6A16A"
          strokeWidth="0.4"
          strokeOpacity="0.3"
          strokeDasharray="2,2"
        />

        {/* ── 1. API Gateway (Globe node) ───────────────────────────── */}
        <g transform="translate(20, 82)">
          <circle
            cx="16"
            cy="16"
            r="13.5"
            stroke="#C6A16A"
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="6"
            ry="13.5"
            stroke="#C6A16A"
            strokeWidth="0.6"
            strokeOpacity="0.55"
          />
          <line
            x1="2.5"
            y1="16"
            x2="29.5"
            y2="16"
            stroke="#C6A16A"
            strokeWidth="0.6"
            strokeOpacity="0.55"
          />
          <line
            x1="5"
            y1="9.5"
            x2="27"
            y2="9.5"
            stroke="#C6A16A"
            strokeWidth="0.45"
            strokeOpacity="0.45"
          />
          <line
            x1="5"
            y1="22.5"
            x2="27"
            y2="22.5"
            stroke="#C6A16A"
            strokeWidth="0.45"
            strokeOpacity="0.45"
          />
          <text
            x="16"
            y="41"
            fontSize="7.5"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="500"
            fill="#F0E2C5"
            fillOpacity="0.85"
            textAnchor="middle"
          >
            API Gateway
          </text>
        </g>

        {/* Ingress dashed arrow */}
        <line
          x1="4"
          y1="98"
          x2="20"
          y2="98"
          stroke="#C6A16A"
          strokeWidth="0.8"
          strokeOpacity="0.6"
          strokeDasharray="2,2"
        />

        {/* API Gateway -> Router Bar */}
        <line
          x1="52"
          y1="98"
          x2="74"
          y2="98"
          stroke="#C6A16A"
          strokeWidth="0.9"
          strokeOpacity="0.8"
          markerEnd="url(#skills-arch-arrow)"
        />

        {/* ── 2. Gateway Router / Ingress Bar ───────────────────────── */}
        <g transform="translate(76, 48)">
          <rect
            x="0"
            y="0"
            width="13"
            height="100"
            stroke="#C6A16A"
            strokeWidth="0.9"
            strokeOpacity="0.78"
            fill="#C6A16A"
            fillOpacity="0.06"
          />
          <line
            x1="6.5"
            y1="4"
            x2="6.5"
            y2="96"
            stroke="#C6A16A"
            strokeWidth="0.5"
            strokeOpacity="0.45"
            strokeDasharray="3,2"
          />
          {/* Tiny port ticks */}
          <line x1="0" y1="22" x2="13" y2="22" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.4" />
          <line x1="0" y1="78" x2="13" y2="78" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.4" />
        </g>

        {/* Branching arrows from Ingress Bar */}
        <path
          d="M 89,64 L 116,64 L 126,50 L 135,50"
          stroke="#C6A16A"
          strokeWidth="0.85"
          strokeOpacity="0.78"
          fill="none"
          markerEnd="url(#skills-arch-arrow)"
        />
        <path
          d="M 89,130 L 116,130 L 126,126 L 135,126"
          stroke="#C6A16A"
          strokeWidth="0.85"
          strokeOpacity="0.78"
          fill="none"
          markerEnd="url(#skills-arch-arrow)"
        />
        {/* Direct route line to server */}
        <path
          d="M 89,96 L 274,96"
          stroke="#C6A16A"
          strokeWidth="0.55"
          strokeOpacity="0.35"
          strokeDasharray="2,2"
        />

        {/* ── 3. Application / Service Layer ────────────────────────── */}
        <g transform="translate(137, 32)">
          <rect
            x="0"
            y="0"
            width="116"
            height="36"
            rx="1.5"
            fill="#C6A16A"
            fillOpacity="0.05"
            stroke="#C6A16A"
            strokeWidth="0.95"
            strokeOpacity="0.8"
          />
          <text
            x="58"
            y="15"
            fontSize="8"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="600"
            fill="#F0E2C5"
            fillOpacity="0.92"
            textAnchor="middle"
          >
            Application / Service
          </text>
          <text
            x="58"
            y="26"
            fontSize="8"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="600"
            fill="#F0E2C5"
            fillOpacity="0.92"
            textAnchor="middle"
          >
            Layer
          </text>
        </g>

        {/* ── 4. Authentication / JWT ───────────────────────────────── */}
        <g transform="translate(137, 112)">
          <rect
            x="0"
            y="0"
            width="116"
            height="28"
            rx="1.5"
            fill="#C6A16A"
            fillOpacity="0.05"
            stroke="#C6A16A"
            strokeWidth="0.95"
            strokeOpacity="0.78"
          />
          <text
            x="58"
            y="17"
            fontSize="8"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="600"
            fill="#F0E2C5"
            fillOpacity="0.92"
            textAnchor="middle"
          >
            Authentication / JWT
          </text>
        </g>

        {/* Bidirectional link: App <-> Auth */}
        <line
          x1="195"
          y1="68"
          x2="195"
          y2="110"
          stroke="#C6A16A"
          strokeWidth="0.8"
          strokeOpacity="0.7"
          strokeDasharray="3,2"
          markerEnd="url(#skills-arch-arrow)"
        />
        <text
          x="199"
          y="90"
          fontSize="5.5"
          fontFamily="var(--font-inter), Inter, sans-serif"
          fontStyle="italic"
          fill="#C5B69D"
          fillOpacity="0.7"
        >
          RBAC / token verify
        </text>

        {/* ── 5. Server Tower ───────────────────────────────────────── */}
        <g transform="translate(278, 36)">
          <rect
            x="0"
            y="0"
            width="30"
            height="68"
            rx="1.5"
            fill="#C6A16A"
            fillOpacity="0.05"
            stroke="#C6A16A"
            strokeWidth="0.9"
            strokeOpacity="0.8"
          />
          <line x1="5" y1="10" x2="25" y2="10" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.55" />
          <line x1="5" y1="17" x2="25" y2="17" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.55" />
          <line x1="5" y1="24" x2="25" y2="24" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.55" />
          <circle cx="21" cy="36" r="1.6" fill="#9F3025" fillOpacity="0.85" />
          <circle cx="14" cy="36" r="1.6" fill="#C6A16A" fillOpacity="0.85" />
          <text
            x="15"
            y="58"
            fontSize="7"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="500"
            fill="#F0E2C5"
            fillOpacity="0.88"
            textAnchor="middle"
          >
            Server
          </text>
        </g>

        {/* App Layer -> Server & Auth -> Server */}
        <line
          x1="253"
          y1="50"
          x2="276"
          y2="50"
          stroke="#C6A16A"
          strokeWidth="0.85"
          strokeOpacity="0.78"
          markerEnd="url(#skills-arch-arrow)"
        />
        <path
          d="M 253,126 L 266,126 L 266,80 L 276,80"
          stroke="#C6A16A"
          strokeWidth="0.75"
          strokeOpacity="0.6"
          fill="none"
          markerEnd="url(#skills-arch-arrow)"
        />

        {/* Downward Flow Arrows to Persistence & Messaging */}
        {/* App/Auth -> PostgreSQL */}
        <path
          d="M 164,140 L 164,160 L 130,160 L 130,170"
          stroke="#C6A16A"
          strokeWidth="0.8"
          strokeOpacity="0.72"
          fill="none"
          markerEnd="url(#skills-arch-arrow)"
        />
        {/* App/Auth -> Redis */}
        <line
          x1="195"
          y1="140"
          x2="195"
          y2="170"
          stroke="#C6A16A"
          strokeWidth="0.8"
          strokeOpacity="0.72"
          markerEnd="url(#skills-arch-arrow)"
        />
        {/* Server -> RabbitMQ */}
        <path
          d="M 293,104 L 293,160 L 264,160 L 264,170"
          stroke="#C6A16A"
          strokeWidth="0.8"
          strokeOpacity="0.72"
          fill="none"
          markerEnd="url(#skills-arch-arrow)"
        />
        {/* Redis <-> PostgreSQL sync line */}
        <line
          x1="148"
          y1="188"
          x2="177"
          y2="188"
          stroke="#C6A16A"
          strokeWidth="0.6"
          strokeOpacity="0.45"
          strokeDasharray="2,2"
        />

        {/* ── 6. PostgreSQL Database ────────────────────────────────── */}
        <g transform="translate(110, 173)">
          <ellipse
            cx="20"
            cy="5.5"
            rx="15"
            ry="4.5"
            fill="#17100D"
            stroke="#C6A16A"
            strokeWidth="0.85"
            strokeOpacity="0.85"
          />
          <line x1="5" y1="5.5" x2="5" y2="27" stroke="#C6A16A" strokeWidth="0.85" strokeOpacity="0.85" />
          <line x1="35" y1="5.5" x2="35" y2="27" stroke="#C6A16A" strokeWidth="0.85" strokeOpacity="0.85" />
          <path d="M 5,16 A 15,4.5 0 0,0 35,16" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.6" fill="none" />
          <path d="M 5,27 A 15,4.5 0 0,0 35,27" stroke="#C6A16A" strokeWidth="0.85" strokeOpacity="0.85" fill="none" />
          <text
            x="20"
            y="41"
            fontSize="6.8"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="500"
            fill="#F0E2C5"
            fillOpacity="0.85"
            textAnchor="middle"
          >
            PostgreSQL
          </text>
          <text
            x="20"
            y="49"
            fontSize="6.2"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fill="#C5B69D"
            fillOpacity="0.72"
            textAnchor="middle"
          >
            Database
          </text>
        </g>

        {/* ── 7. Redis Cache ────────────────────────────────────────── */}
        <g transform="translate(177, 173)">
          <rect
            x="4"
            y="3"
            width="28"
            height="25"
            rx="1.5"
            fill="#C6A16A"
            fillOpacity="0.06"
            stroke="#C6A16A"
            strokeWidth="0.85"
            strokeOpacity="0.82"
          />
          <line x1="4" y1="11.5" x2="32" y2="11.5" stroke="#C6A16A" strokeWidth="0.55" strokeOpacity="0.45" />
          <line x1="4" y1="19.5" x2="32" y2="19.5" stroke="#C6A16A" strokeWidth="0.55" strokeOpacity="0.45" />
          <circle cx="9.5" cy="7.2" r="1.2" fill="#9F3025" fillOpacity="0.85" />
          <circle cx="9.5" cy="15.5" r="1.2" fill="#C6A16A" fillOpacity="0.85" />
          <circle cx="9.5" cy="23.5" r="1.2" fill="#C6A16A" fillOpacity="0.65" />
          <text
            x="18"
            y="41"
            fontSize="6.8"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="500"
            fill="#F0E2C5"
            fillOpacity="0.85"
            textAnchor="middle"
          >
            Redis
          </text>
          <text
            x="18"
            y="49"
            fontSize="6.2"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fill="#C5B69D"
            fillOpacity="0.72"
            textAnchor="middle"
          >
            Cache
          </text>
        </g>

        {/* ── 8. RabbitMQ Message Queue ─────────────────────────────── */}
        <g transform="translate(242, 173)">
          <path
            d="M 2,5 L 32,5 L 40,16 L 32,27 L 2,27 Z"
            fill="#C6A16A"
            fillOpacity="0.06"
            stroke="#C6A16A"
            strokeWidth="0.85"
            strokeOpacity="0.82"
          />
          <line x1="9" y1="5" x2="9" y2="27" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="16" y1="5" x2="16" y2="27" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="23" y1="5" x2="23" y2="27" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="30" y1="5" x2="30" y2="27" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.5" />
          <text
            x="21"
            y="41"
            fontSize="6.8"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fontWeight="500"
            fill="#F0E2C5"
            fillOpacity="0.85"
            textAnchor="middle"
          >
            RabbitMQ
          </text>
          <text
            x="21"
            y="49"
            fontSize="6.2"
            fontFamily="var(--font-inter), Inter, sans-serif"
            fill="#C5B69D"
            fillOpacity="0.72"
            textAnchor="middle"
          >
            Message Queue
          </text>
        </g>

        {/* Side engineering notes */}
        <text
          x="320"
          y="132"
          fontSize="5.2"
          fontFamily="var(--font-inter), Inter, sans-serif"
          fontStyle="italic"
          fill="#C6A16A"
          fillOpacity="0.5"
        >
          async workers
        </text>
        <text
          x="105"
          y="153"
          fontSize="5.2"
          fontFamily="var(--font-inter), Inter, sans-serif"
          fontStyle="italic"
          fill="#C6A16A"
          fillOpacity="0.5"
          textAnchor="end"
        >
          data flow
        </text>

        {/* Bottom drafting scale */}
        <line x1="108" y1="236" x2="296" y2="236" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.38" />
        {[108, 146, 184, 222, 260, 296].map((x, i) => (
          <g key={x}>
            <line x1={x} y1="233" x2={x} y2="239" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.45" />
            <text
              x={x}
              y="247"
              fontSize="5"
              fontFamily="var(--font-inter), Inter, sans-serif"
              fill="#C6A16A"
              fillOpacity="0.45"
              textAnchor="middle"
            >
              {i * 10}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   PANEL VECTOR ILLUSTRATIONS (Crisp schematics inside each skill plate)
═══════════════════════════════════════════════════════════════════════ */

/** Panel 01 — Languages: Code manuscript / editor schematic */
function CodeManuscriptIllustration() {
  return (
    <svg viewBox="0 0 120 84" fill="none" className="w-full h-full select-none" aria-hidden="true">
      {/* Editor pane */}
      <rect x="4" y="4" width="112" height="76" rx="1.5" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.35" />
      <line x1="18" y1="4" x2="18" y2="80" stroke="#C6A16A" strokeWidth="0.45" strokeOpacity="0.25" />
      {/* Line numbers */}
      {[15, 25, 35, 45, 55, 65].map((y, idx) => (
        <text key={y} x="11" y={y + 3} fontSize="4.5" fontFamily="monospace" fill="#C6A16A" fillOpacity="0.35" textAnchor="middle">
          0{idx + 1}
        </text>
      ))}
      {/* Syntax token bars */}
      <rect x="24" y="13" width="22" height="4" rx="0.8" fill="#9F3025" fillOpacity="0.55" />
      <rect x="50" y="13" width="44" height="4" rx="0.8" fill="#C6A16A" fillOpacity="0.4" />
      <rect x="32" y="23" width="32" height="3.5" rx="0.8" fill="#C6A16A" fillOpacity="0.35" />
      <rect x="68" y="23" width="24" height="3.5" rx="0.8" fill="#F0E2C5" fillOpacity="0.22" />
      <rect x="32" y="33" width="48" height="3.5" rx="0.8" fill="#F0E2C5" fillOpacity="0.22" />
      <rect x="84" y="33" width="18" height="3.5" rx="0.8" fill="#9F3025" fillOpacity="0.45" />
      <rect x="24" y="43" width="16" height="4" rx="0.8" fill="#9F3025" fillOpacity="0.5" />
      <rect x="44" y="43" width="46" height="4" rx="0.8" fill="#C6A16A" fillOpacity="0.35" />
      <rect x="32" y="53" width="56" height="3.5" rx="0.8" fill="#C6A16A" fillOpacity="0.28" />
      <rect x="24" y="63" width="12" height="3.5" rx="0.8" fill="#C6A16A" fillOpacity="0.4" />
      {/* Subtle brace */}
      <path
        d="M 104,16 C 108,16 109,19 109,24 C 109,27 111,29 113,30 C 111,31 109,33 109,36 C 109,41 108,44 104,44"
        stroke="#C6A16A"
        strokeWidth="0.6"
        strokeOpacity="0.35"
      />
    </svg>
  );
}

/** Panel 02 — Frontend Engineering: Exploded isometric UI layers */
function FrontendLayersIllustration() {
  return (
    <svg viewBox="0 0 120 84" fill="none" className="w-full h-full select-none" aria-hidden="true">
      {/* Top isometric plane — Layout */}
      <polygon
        points="48,8 88,20 48,32 8,20"
        fill="#C6A16A"
        fillOpacity="0.08"
        stroke="#C6A16A"
        strokeWidth="0.75"
        strokeOpacity="0.65"
      />
      <line x1="26" y1="20" x2="48" y2="26" stroke="#C6A16A" strokeWidth="0.45" strokeOpacity="0.45" />
      <rect x="38" y="14" width="20" height="5" fill="#9F3025" fillOpacity="0.35" stroke="#9F3025" strokeWidth="0.4" strokeOpacity="0.6" />
      {/* Middle plane — Components */}
      <polygon
        points="48,28 88,40 48,52 8,40"
        fill="#C6A16A"
        fillOpacity="0.06"
        stroke="#C6A16A"
        strokeWidth="0.7"
        strokeOpacity="0.52"
      />
      {/* Bottom plane — Styling / DOM */}
      <polygon
        points="48,48 88,60 48,72 8,60"
        fill="#C6A16A"
        fillOpacity="0.04"
        stroke="#C6A16A"
        strokeWidth="0.65"
        strokeOpacity="0.4"
      />
      {/* Drop guides */}
      <line x1="8" y1="20" x2="8" y2="60" stroke="#C6A16A" strokeWidth="0.45" strokeOpacity="0.32" strokeDasharray="2,2" />
      <line x1="88" y1="20" x2="88" y2="60" stroke="#C6A16A" strokeWidth="0.45" strokeOpacity="0.32" strokeDasharray="2,2" />
      {/* Callout annotations */}
      <line x1="88" y1="20" x2="96" y2="20" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.45" />
      <text x="98" y="21.5" fontSize="4.5" fontFamily="var(--font-inter), Inter, sans-serif" fill="#C6A16A" fillOpacity="0.55">Layout</text>
      <line x1="88" y1="40" x2="96" y2="40" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.45" />
      <text x="98" y="41.5" fontSize="4.5" fontFamily="var(--font-inter), Inter, sans-serif" fill="#C6A16A" fillOpacity="0.55">State</text>
      <line x1="88" y1="60" x2="96" y2="60" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.45" />
      <text x="98" y="61.5" fontSize="4.5" fontFamily="var(--font-inter), Inter, sans-serif" fill="#C6A16A" fillOpacity="0.55">DOM</text>
    </svg>
  );
}

/** Panel 03 — Backend Engineering: API, Auth & Service request flow */
function BackendArchitectureIllustration() {
  return (
    <svg viewBox="0 0 120 84" fill="none" className="w-full h-full select-none" aria-hidden="true">
      <rect x="6" y="31" width="24" height="20" rx="1.5" fill="#C6A16A" fillOpacity="0.06" stroke="#C6A16A" strokeWidth="0.75" strokeOpacity="0.62" />
      <text x="18" y="43" fontSize="5" fontFamily="var(--font-inter), Inter, sans-serif" fontWeight="600" fill="#C6A16A" fillOpacity="0.85" textAnchor="middle">API</text>

      <rect x="46" y="15" width="28" height="20" rx="1.5" fill="#C6A16A" fillOpacity="0.06" stroke="#C6A16A" strokeWidth="0.75" strokeOpacity="0.62" />
      <text x="60" y="27" fontSize="4.8" fontFamily="var(--font-inter), Inter, sans-serif" fontWeight="600" fill="#C6A16A" fillOpacity="0.85" textAnchor="middle">Service</text>

      <rect x="46" y="47" width="28" height="20" rx="1.5" fill="#9F3025" fillOpacity="0.14" stroke="#9F3025" strokeWidth="0.75" strokeOpacity="0.6" />
      <text x="60" y="59" fontSize="4.8" fontFamily="var(--font-inter), Inter, sans-serif" fontWeight="600" fill="#F0E2C5" fillOpacity="0.8" textAnchor="middle">JWT/RBAC</text>

      <rect x="90" y="31" width="24" height="20" rx="1.5" fill="#C6A16A" fillOpacity="0.06" stroke="#C6A16A" strokeWidth="0.75" strokeOpacity="0.62" />
      <text x="102" y="43" fontSize="5" fontFamily="var(--font-inter), Inter, sans-serif" fontWeight="600" fill="#C6A16A" fillOpacity="0.85" textAnchor="middle">Repo</text>

      {/* Directional Connectors */}
      <path d="M 30,38 L 46,26" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.55" />
      <path d="M 30,44 L 46,56" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.55" />
      <path d="M 74,26 L 90,38" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.55" />
      <path d="M 74,56 L 90,44" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.55" />
      <line x1="60" y1="35" x2="60" y2="47" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.45" strokeDasharray="2,2" />
    </svg>
  );
}

/** Panel 04 — Databases & Messaging: Database cylinders + storage nodes */
function DatabaseStorageIllustration() {
  return (
    <svg viewBox="0 0 110 80" fill="none" className="w-full h-full select-none" aria-hidden="true">
      {/* Back Left Cylinder */}
      <g transform="translate(12, 10)">
        <ellipse cx="16" cy="5.5" rx="14" ry="4.5" fill="#17100D" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.52" />
        <line x1="2" y1="5.5" x2="2" y2="21" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.52" />
        <line x1="30" y1="5.5" x2="30" y2="21" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.52" />
        <path d="M 2,13 A 14,4.5 0 0,0 30,13" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.38" fill="none" />
        <path d="M 2,21 A 14,4.5 0 0,0 30,21" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.52" fill="none" />
      </g>
      {/* Back Right Cylinder */}
      <g transform="translate(64, 10)">
        <ellipse cx="16" cy="5.5" rx="14" ry="4.5" fill="#17100D" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.52" />
        <line x1="2" y1="5.5" x2="2" y2="21" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.52" />
        <line x1="30" y1="5.5" x2="30" y2="21" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.52" />
        <path d="M 2,13 A 14,4.5 0 0,0 30,13" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.38" fill="none" />
        <path d="M 2,21 A 14,4.5 0 0,0 30,21" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.52" fill="none" />
      </g>
      {/* Front Center Primary Cylinder */}
      <g transform="translate(37, 34)">
        <ellipse cx="18" cy="6" rx="16" ry="5" fill="#17100D" stroke="#C6A16A" strokeWidth="0.8" strokeOpacity="0.78" />
        <line x1="2" y1="6" x2="2" y2="28" stroke="#C6A16A" strokeWidth="0.8" strokeOpacity="0.78" />
        <line x1="34" y1="6" x2="34" y2="28" stroke="#C6A16A" strokeWidth="0.8" strokeOpacity="0.78" />
        <path d="M 2,17 A 16,5 0 0,0 34,17" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.5" fill="none" />
        <path d="M 2,28 A 16,5 0 0,0 34,28" stroke="#C6A16A" strokeWidth="0.8" strokeOpacity="0.78" fill="none" />
      </g>
      {/* Sync Lines */}
      <line x1="28" y1="31" x2="46" y2="41" stroke="#C6A16A" strokeWidth="0.55" strokeOpacity="0.45" strokeDasharray="2,2" />
      <line x1="80" y1="31" x2="64" y2="41" stroke="#C6A16A" strokeWidth="0.55" strokeOpacity="0.45" strokeDasharray="2,2" />
      <line x1="44" y1="15" x2="64" y2="15" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.35" strokeDasharray="2,2" />
    </svg>
  );
}

/** Panel 05 — Tools & Platforms: Connected developer toolchain workflow */
function ToolchainIllustration() {
  return (
    <svg viewBox="0 0 110 80" fill="none" className="w-full h-full select-none" aria-hidden="true">
      {/* Git Branch Tree */}
      <line x1="18" y1="14" x2="18" y2="62" stroke="#C6A16A" strokeWidth="0.9" strokeOpacity="0.65" />
      <circle cx="18" cy="18" r="2.8" fill="#17100D" stroke="#C6A16A" strokeWidth="0.8" strokeOpacity="0.8" />
      <circle cx="18" cy="56" r="2.8" fill="#17100D" stroke="#C6A16A" strokeWidth="0.8" strokeOpacity="0.8" />
      <path d="M 18,30 C 26,30 31,36 31,41 L 31,46" stroke="#C6A16A" strokeWidth="0.8" strokeOpacity="0.6" fill="none" />
      <circle cx="31" cy="43" r="2.8" fill="#9F3025" stroke="#C6A16A" strokeWidth="0.8" strokeOpacity="0.9" />

      {/* Link to Container */}
      <line x1="34" y1="43" x2="52" y2="26" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.45" strokeDasharray="2,2" />

      {/* Container Box */}
      <g transform="translate(52, 12)">
        <rect x="0" y="0" width="48" height="26" rx="1.5" fill="#C6A16A" fillOpacity="0.06" stroke="#C6A16A" strokeWidth="0.75" strokeOpacity="0.65" />
        <line x1="16" y1="0" x2="16" y2="26" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.32" />
        <line x1="32" y1="0" x2="32" y2="26" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.32" />
        <line x1="0" y1="13" x2="48" y2="13" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.32" />
        <text x="24" y="9" fontSize="4.8" fontFamily="var(--font-inter), Inter, sans-serif" fill="#C6A16A" fillOpacity="0.7" textAnchor="middle">IMAGE</text>
      </g>

      {/* Deploy Terminal Node */}
      <g transform="translate(52, 48)">
        <rect x="0" y="0" width="48" height="20" rx="1.5" fill="#C6A16A" fillOpacity="0.04" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.5" />
        <text x="6" y="12.5" fontSize="5" fontFamily="monospace" fill="#C6A16A" fillOpacity="0.72">$ deploy --prod</text>
      </g>
      <line x1="76" y1="38" x2="76" y2="48" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.5" />
    </svg>
  );
}

/** Panel 06 — Academic: Tree graph topology & memory register schematic */
function AcademicTopologyIllustration() {
  return (
    <svg viewBox="0 0 110 80" fill="none" className="w-full h-full select-none" aria-hidden="true">
      {/* Tree edges */}
      <line x1="55" y1="14" x2="33" y2="30" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.45" />
      <line x1="55" y1="14" x2="77" y2="30" stroke="#C6A16A" strokeWidth="0.7" strokeOpacity="0.45" />
      <line x1="33" y1="30" x2="19" y2="48" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.35" />
      <line x1="33" y1="30" x2="45" y2="48" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.35" />
      <line x1="77" y1="30" x2="65" y2="48" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.35" />
      <line x1="77" y1="30" x2="91" y2="48" stroke="#C6A16A" strokeWidth="0.6" strokeOpacity="0.35" />
      {/* Graph mesh edge */}
      <line x1="45" y1="48" x2="65" y2="48" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.28" strokeDasharray="2,2" />

      {/* Nodes */}
      <circle cx="55" cy="14" r="4" fill="#17100D" stroke="#9F3025" strokeWidth="0.85" strokeOpacity="0.85" />
      <circle cx="33" cy="30" r="3.4" fill="#17100D" stroke="#C6A16A" strokeWidth="0.75" strokeOpacity="0.72" />
      <circle cx="77" cy="30" r="3.4" fill="#17100D" stroke="#C6A16A" strokeWidth="0.75" strokeOpacity="0.72" />
      <circle cx="19" cy="48" r="2.8" fill="#17100D" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.58" />
      <circle cx="45" cy="48" r="2.8" fill="#17100D" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.58" />
      <circle cx="65" cy="48" r="2.8" fill="#17100D" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.58" />
      <circle cx="91" cy="48" r="2.8" fill="#17100D" stroke="#C6A16A" strokeWidth="0.65" strokeOpacity="0.58" />

      {/* Memory register slots */}
      <g transform="translate(17, 60)">
        {[0, 19, 38, 57].map((x) => (
          <rect
            key={x}
            x={x}
            y="0"
            width="17"
            height="10"
            rx="1"
            fill="#C6A16A"
            fillOpacity="0.06"
            stroke="#C6A16A"
            strokeWidth="0.55"
            strokeOpacity="0.4"
          />
        ))}
        <text x="37" y="7" fontSize="4.2" fontFamily="monospace" fill="#C6A16A" fillOpacity="0.5" textAnchor="middle">
          O(log n)
        </text>
      </g>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   BOTTOM DIAMOND STAR ORNAMENT
═══════════════════════════════════════════════════════════════════════ */
function DiamondStarOrnament() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="w-7 h-7 sm:w-8 sm:h-8 select-none pointer-events-none"
      aria-hidden="true"
    >
      <path
        d="M 24,2 L 27.5,18.5 L 46,24 L 27.5,29.5 L 24,46 L 20.5,29.5 L 2,24 L 20.5,18.5 Z"
        fill="#C6A16A"
        fillOpacity="0.22"
        stroke="#C6A16A"
        strokeWidth="0.8"
        strokeOpacity="0.75"
      />
      <path
        d="M 24,11 L 26,21 L 37,24 L 26,27 L 24,37 L 22,27 L 11,24 L 22,21 Z"
        fill="#F0E2C5"
        fillOpacity="0.85"
      />
      <circle cx="24" cy="24" r="1.4" fill="#17100D" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   SKILL PANEL (Engineering Plate)
═══════════════════════════════════════════════════════════════════════ */
interface SkillPanelData {
  number: string;
  category: string;
  skills: string[] | string[][];
  illustration: React.ReactNode;
}

function SkillPanel({
  number,
  category,
  skills,
  illustration,
  delay = 0,
  wideLeftCol = false,
}: SkillPanelData & { delay?: number; wideLeftCol?: boolean }) {
  const isMultiCol = Array.isArray(skills[0]);

  return (
    <motion.article
      variants={fadeUp(delay)}
      className="relative h-full flex flex-col justify-start px-4 py-3.5 xl:px-5 xl:py-4 overflow-hidden"
      style={{
        border: "1px solid rgba(198,161,106,0.28)",
        background:
          "linear-gradient(155deg, rgba(38,23,17,0.52) 0%, rgba(23,16,13,0.72) 100%)",
      }}
      aria-label={`${number} — ${category}`}
    >
      {/* Corner survey marks matching ProjectsSection field-report card */}
      <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#C6A16A]/65 pointer-events-none" aria-hidden="true" />
      <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#C6A16A]/65 pointer-events-none" aria-hidden="true" />
      <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#C6A16A]/65 pointer-events-none" aria-hidden="true" />
      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#C6A16A]/65 pointer-events-none" aria-hidden="true" />

      {/* Subtle fine measurement tick marks along right inside edge */}
      <div
        aria-hidden="true"
        className="hidden sm:flex absolute right-1 top-3 bottom-3 flex-col justify-between pointer-events-none select-none opacity-25"
      >
        {Array.from({ length: 11 }).map((_, idx) => (
          <span
            key={idx}
            className="block self-end"
            style={{
              width: idx % 5 === 0 ? 5 : 2.5,
              height: 1,
              background: "#C6A16A",
            }}
          />
        ))}
      </div>

      {/* Header: Prominent Rye Number + Category Title in Inter */}
      <div className="relative z-10 flex items-baseline gap-2.5 pb-2 mb-2.5 border-b border-[#C6A16A]/18">
        <span
          className="font-rye leading-none select-none text-[#F0E2C5]"
          style={{ fontSize: "clamp(1.3rem, 1.85vw, 1.65rem)" }}
        >
          {number}
        </span>
        <span
          className="font-inter text-xs leading-none select-none"
          style={{ color: "rgba(198,161,106,0.75)" }}
        >
          —
        </span>
        <h3
          className="font-inter font-semibold uppercase tracking-[0.13em] text-[#C6A16A]"
          style={{ fontSize: "clamp(0.7rem, 0.85vw, 0.82rem)" }}
        >
          {category}
        </h3>
      </div>

      {/* Body: Readable skill names + crisp subtle vector illustration */}
      <div className="relative z-10 flex-1 flex items-start justify-between gap-2 min-h-0">
        {isMultiCol ? (
          <div
            className={`relative z-10 w-full grid grid-cols-1 gap-x-3.5 gap-y-1 ${
              wideLeftCol
                ? "sm:grid-cols-[1.22fr_1fr]"
                : "sm:grid-cols-2"
            }`}
          >
            {(skills as string[][]).map((col, cIdx) => (
              <ul key={cIdx} className="flex flex-col gap-1">
                {col.map((item) => (
                  <li
                    key={item}
                    className="font-inter text-[12px] lg:text-[12.5px] xl:text-[13.5px] leading-[1.38]"
                    style={{ color: "rgba(240,226,197,0.88)" }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ) : (
          <ul className="relative z-10 flex flex-col gap-1 pr-2">
            {(skills as string[]).map((item) => (
              <li
                key={item}
                className="font-inter text-[12px] lg:text-[12.5px] xl:text-[13.5px] leading-[1.38]"
                style={{ color: "rgba(240,226,197,0.88)" }}
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        {/* Single-col panels (01-03) get clear side-by-side placement; 2-col panels (04-06) anchor subtly behind bottom-right so wide titles never squeeze */}
        {isMultiCol ? (
          <div
            aria-hidden="true"
            className="hidden sm:block absolute right-1.5 bottom-0 w-[108px] h-[72px] pointer-events-none opacity-30"
          >
            {illustration}
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="hidden sm:block shrink-0 w-[104px] xl:w-[116px] h-[72px] xl:h-[80px] self-center opacity-70 pointer-events-none"
          >
            {illustration}
          </div>
        )}
      </div>
    </motion.article>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   MAIN SKILLS SECTION COMPONENT
   Uses exact same `max-w-7xl mx-auto` & `1.5rem` horizontal padding
   and `7rem` top navbar clearance as ProjectsSection.
═══════════════════════════════════════════════════════════════════════ */
export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px 0px" });

  /* Row-major order guarantees equal row heights on desktop (lg:grid-rows-3)
     AND natural 01 -> 02 -> 03 -> 04 -> 05 -> 06 reading order on mobile. */
  const skillPanels: SkillPanelData[] = [
    {
      number: "01",
      category: "LANGUAGES",
      skills: ["C / C++", "Python", "JavaScript", "TypeScript"],
      illustration: <CodeManuscriptIllustration />,
    },
    {
      number: "02",
      category: "FRONTEND ENGINEERING",
      skills: ["Next.js", "React.js", "Vite", "Tailwind CSS", "HTML", "CSS"],
      illustration: <FrontendLayersIllustration />,
    },
    {
      number: "03",
      category: "BACKEND ENGINEERING",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT Authentication",
        "RBAC",
      ],
      illustration: <BackendArchitectureIllustration />,
    },
    {
      number: "04",
      category: "DATABASES & MESSAGING",
      skills: [
        ["PostgreSQL", "Prisma", "Mongoose", "RabbitMQ"],
        ["MongoDB", "Redis", "SQL"],
      ],
      illustration: <DatabaseStorageIllustration />,
    },
    {
      number: "05",
      category: "TOOLS & PLATFORMS",
      skills: [
        ["Git", "Docker", "Railway", "Vercel"],
        ["GitHub", "Postman", "Render", "Linux"],
      ],
      illustration: <ToolchainIllustration />,
    },
    {
      number: "06",
      category: "ACADEMIC",
      skills: [
        [
          "Data Structures and Algorithms",
          "Operating Systems",
          "Object-Oriented Programming",
          "Application Programming",
        ],
        [
          "Software Engineering",
          "Database Management Systems",
          "Computer Networks",
        ],
      ],
      illustration: <AcademicTopologyIllustration />,
    },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Chapter IV — The Art of Engineering: Skills"
      className="relative w-full overflow-x-hidden lg:min-h-[100svh] flex flex-col"
      style={{ background: "var(--bg-deep)" }}
    >
      {/* Background Cartography */}
      <BackgroundTopoContours />
      <EdgeSurveyRulers />

      {/* Main Content Container — exact horizontal boundaries & navbar spacing as ProjectsSection */}
      <div
        className="max-w-7xl mx-auto w-full relative z-10 flex-1 min-h-0 flex flex-col justify-between px-6 pt-24 pb-10 lg:pt-[7rem] lg:pb-5"
      >
        {/* Two-column Main Split: Left Editorial (~34%) + Right 2x3 Skill Grid (~66%) */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-8 xl:gap-10 flex-1 min-h-0">
          {/* ── LEFT COLUMN (~34%) ──────────────────────────────────── */}
          <div className="w-full lg:w-[34%] flex flex-col justify-between min-h-0">
            <div>
              {/* Chapter label */}
              <motion.div
                variants={fadeIn(0)}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="flex items-center gap-3 mb-3.5"
              >
                <span
                  className="font-inter text-[10px] sm:text-[11px] tracking-[0.26em] uppercase select-none"
                  style={{ color: "#C6A16A", opacity: 0.88 }}
                >
                  CHAPTER IV / THE FIELD MANUAL
                </span>
                <span
                  className="h-px flex-1 max-w-[64px]"
                  style={{
                    background: "linear-gradient(to right, #C6A16A, transparent)",
                  }}
                />
              </motion.div>

              {/* Main Heading in Rye */}
              <motion.h2
                variants={fadeUp(0.08)}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="font-rye uppercase leading-[0.98] tracking-tight"
                style={{ fontSize: "clamp(1.95rem, 2.75vw, 2.65rem)" }}
              >
                <span className="block text-[#F0E2C5]">THE ART OF</span>
                <span className="block text-[#9F3025] mt-1">ENGINEERING.</span>
              </motion.h2>

              {/* Editorial Description in Cormorant Garamond */}
              <motion.p
                variants={fadeUp(0.16)}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="font-cormorant mt-3.5 leading-snug max-w-[350px]"
                style={{
                  fontSize: "clamp(1.05rem, 1.35vw, 1.25rem)",
                  color: "rgba(240,226,197,0.82)",
                }}
              >
                A collection of tools, disciplines, and lessons gathered along the way.
              </motion.p>
            </div>

            {/* Software Architecture Blueprint Illustration */}
            <motion.div
              variants={fadeIn(0.24)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-6 lg:mt-3 flex-1 min-h-[170px] flex items-end"
            >
              <SoftwareArchitectureBlueprint />
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN (~66%): 2x3 Skill Catalogue Grid ──────── */}
          <motion.div
            variants={fadeIn(0.12)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="w-full lg:w-[66%] flex-1 min-h-0"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-rows-3 gap-3.5 xl:gap-4 h-full">
              {skillPanels.map((panel, idx) => (
                <SkillPanel
                  key={panel.number}
                  {...panel}
                  wideLeftCol={panel.number === "06"}
                  delay={0.08 + idx * 0.05}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── BOTTOM FIELD-CATALOGUE MEASUREMENT SCALE ─────────────── */}
        <motion.div
          variants={fadeIn(0.32)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative mt-6 lg:mt-4 pt-3 flex items-center justify-between select-none pointer-events-none"
        >
          {/* Thin horizontal measurement scale line with tick marks */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 flex justify-between items-start"
            style={{ borderTop: "1px solid rgba(198,161,106,0.28)" }}
          >
            {Array.from({ length: 25 }).map((_, i) => (
              <span
                key={i}
                className="block"
                style={{
                  width: 1,
                  height: i % 6 === 0 ? 7 : i % 3 === 0 ? 4 : 2.5,
                  background: "rgba(198,161,106,0.4)",
                }}
              />
            ))}
          </div>

          {/* Left scale code */}
          <span
            className="hidden sm:inline-block font-inter text-[9px] tracking-[0.22em] uppercase"
            style={{ color: "rgba(198,161,106,0.5)" }}
          >
            SEC. IV · 01–06
          </span>

          {/* Centered label */}
          <p
            className="font-inter uppercase tracking-[0.24em] text-[9px] sm:text-[10px] mx-auto text-center"
            style={{ color: "rgba(198,161,106,0.78)" }}
          >
            FIELD CATALOGUE · SINGLE-VIEW FIELD INDEX
          </p>

          {/* Right scale balance & Diamond Star ornament */}
          <div className="hidden sm:flex items-center gap-3">
            <span
              className="font-inter text-[9px] tracking-[0.22em] uppercase"
              style={{ color: "rgba(198,161,106,0.5)" }}
            >
              SCALE 1:1
            </span>
            <DiamondStarOrnament />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
