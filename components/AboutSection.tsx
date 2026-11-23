"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────
   Image: /images/parchment2.jpg — 1024×682 px (ratio 66.6 %)
   Strategy: `mix-blend-mode: lighten` on the <img> tag.
     • Pure black (#000000) around the parchment reads as the lightest
       of (black, site-bg #17100D) → site-bg wins → edge is invisible.
     • The warm golden parchment tones are lighter than the dark bg →
       parchment wins → shows the texture perfectly.
   The image sits in a CSS-grid cell together with the text so both
   share the same layout slot. On desktop the image is taller and
   determines the row height; on mobile the text is taller and the
   image stretches to fill (acceptable, edges still invisible).
───────────────────────────────────────────────────────────────────── */

/* ── Entrance animation ── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
});

/* ── Wavy ink label line ── */
function InkRule({ flex = false, opacity = 0.3 }: { flex?: boolean; opacity?: number }) {
  return (
    <svg
      viewBox="0 0 300 6"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        display: "block",
        width: flex ? "100%" : "300px",
        height: "5px",
        opacity,
      }}
    >
      <path
        d="M0,3 Q37,1 75,3 Q112,5 150,3 Q187,1 225,3 Q262,5 300,3"
        fill="none"
        stroke="#3A2010"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── Closing divider ── */
function ClosingDivider() {
  return (
    <div style={{ margin: "1.5rem 0", opacity: 0.25 }}>
      <svg
        viewBox="0 0 500 8"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ width: "100%", height: "7px", display: "block" }}
      >
        <path
          d="M0,4 Q62,2 125,4 Q187,6 250,4 Q312,2 375,4 Q437,6 500,4"
          fill="none"
          stroke="#3A2010"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Main component
═══════════════════════════════════════════════════════════════════ */
export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
      id="about"
      ref={ref}
      aria-label="About section"
      style={{
        /* Keep website's dark brown background — no overrides */
        background: "#17100D",
        padding: "6rem 0 8rem",
        overflow: "hidden",
      }}
    >
      {/* ─── Chapter eyebrow (unchanged) ──────────────────────────── */}
      <motion.div
        variants={fadeUp(0)}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.75rem",
          marginBottom: "2.5rem",
        }}
      >
        <span
          style={{
            width: "50px",
            height: "1px",
            background: "linear-gradient(to right, transparent, #D6BD91)",
            display: "block",
          }}
        />
        <span
          className="font-rye"
          style={{
            color: "#D6BD91",
            fontSize: "11px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          Chapter II
        </span>
        <span
          style={{
            width: "50px",
            height: "1px",
            background: "linear-gradient(to left, transparent, #D6BD91)",
            display: "block",
          }}
        />
      </motion.div>

      {/* ─── Parchment sheet ──────────────────────────────────────── */}
      {/*
        Outer wrapper: 90 % of viewport, capped at 1250 px.
        CSS-grid trick: both the <img> and the text <div> share the
        same grid cell (column 1 / row 1). The row height equals the
        taller of the two siblings, so:
          • Desktop: image is taller → it sets the height, text sits
            vertically centred inside.
          • Mobile: text is taller → image stretches to fill
            (black edges remain invisible via mix-blend-mode: lighten).
      */}
      <motion.div
        variants={fadeUp(0.1)}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gridTemplateRows: "1fr",
          width: "90%",
          maxWidth: "1250px",
          margin: "0 auto",
          /* No background, no border-radius, no box-shadow rectangle */
        }}
      >
        {/* ── Parchment image — blends black edges into dark bg ── */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/parchment2.jpg"
          alt=""
          aria-hidden="true"
          style={{
            gridColumn: "1",
            gridRow: "1",
            width: "100%",
            height: "100%",
            objectFit: "fill",   /* fills the grid cell; slight vertical stretch on mobile is acceptable */
            display: "block",
            /*
              lighten blending:
                pixel = max(source, destination)
              Black source pixel (0,0,0) → destination (#17100D) wins → invisible edge.
              Warm parchment pixel (e.g. #D4A85A) → parchment wins → shows naturally.
            */
            mixBlendMode: "lighten",
            userSelect: "none",
            pointerEvents: "none",
            /* Minimum height so the parchment is never too flat on tiny screens */
            minHeight: "clamp(380px, 66.6vw, 855px)",
          }}
        />

        {/* ── Text content layer ── */}
        {/*
          Sits in the same grid cell, above the image (z-index 1).
          Percentage-based padding keeps text safely inside the
          parchment's visible warm area, away from the dark burnt edges.
          The burnt border is roughly 6–8 % of the image on each side.
        */}
        <div
          style={{
            gridColumn: "1",
            gridRow: "1",
            alignSelf: "center",
            zIndex: 1,
            padding:
              "clamp(2.5rem, 9%, 5.5rem) clamp(2rem, 11%, 7rem)",
          }}
        >
          {/* ── "THE STORY SO FAR" label + ink rule ── */}
          <motion.div
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.65rem",
              marginBottom: "1.5rem",
            }}
          >
            <span
              className="font-rye"
              style={{
                color: "#2C1810",
                fontSize: "clamp(9px, 1.1vw, 12px)",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
                opacity: 0.65,
                lineHeight: 1,
              }}
            >
              The Story So Far
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <InkRule flex opacity={0.28} />
            </div>
          </motion.div>

          {/* ── Main heading ── */}
          <motion.h2
            variants={fadeUp(0.3)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="font-rye"
            style={{
              color: "#2C1810",
              fontSize: "clamp(1.8rem, 4.5vw, 3.25rem)",
              lineHeight: 1.1,
              marginBottom: "1.75rem",
              letterSpacing: "0.01em",
            }}
          >
            Howdy, I&apos;m Utkarsh.
          </motion.h2>

          {/* ── Body paragraphs ── */}
          <motion.div
            variants={fadeUp(0.4)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{ maxWidth: "68ch" }}
          >
            <p
              className="font-body"
              style={{
                color: "#2C1810",
                fontSize: "clamp(0.875rem, 1.5vw, 1.025rem)",
                lineHeight: 1.9,
                marginBottom: "1.15rem",
                opacity: 0.82,
              }}
            >
              I&apos;m a full-stack developer with a strong lean toward the backend — the kind of engineer who
              finds genuine satisfaction in a clean API, a well-structured database, and logic that actually
              holds up under pressure. I&apos;ve built things that run in production, broken things in
              development, and learned more from the latter than the former.
            </p>
            <p
              className="font-body"
              style={{
                color: "#2C1810",
                fontSize: "clamp(0.875rem, 1.5vw, 1.025rem)",
                lineHeight: 1.9,
                marginBottom: "1.15rem",
                opacity: 0.82,
              }}
            >
              My toolkit spans Node.js, TypeScript, PostgreSQL, and a growing list of frameworks I&apos;ve
              picked up along the way. On the frontend, I work with React and Next.js — building interfaces
              that are fast, accessible, and don&apos;t get in the user&apos;s way. I care about the craft,
              not just the output.
            </p>
            <p
              className="font-body"
              style={{
                color: "#2C1810",
                fontSize: "clamp(0.875rem, 1.5vw, 1.025rem)",
                lineHeight: 1.9,
                opacity: 0.82,
              }}
            >
              Outside of work, I&apos;m usually deep in a side project, chasing a tricky bug, or reading
              about something that has absolutely nothing to do with code — which somehow always ends up
              influencing the way I think about it.
            </p>
          </motion.div>

          {/* ── Closing divider + italic line ── */}
          <motion.div
            variants={fadeUp(0.55)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <ClosingDivider />
            <p
              className="font-cormorant"
              style={{
                color: "#2C1810",
                fontSize: "clamp(1.05rem, 2vw, 1.35rem)",
                fontStyle: "italic",
                lineHeight: 1.6,
                opacity: 0.75,
                textAlign: "center",
                letterSpacing: "0.015em",
              }}
            >
              Still learning. Still building. Always exploring.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
