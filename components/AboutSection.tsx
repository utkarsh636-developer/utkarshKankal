"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════════════
   ANIMATION PRESETS
   Restrained editorial entrance matching Hero, Projects, and Skills.
═══════════════════════════════════════════════════════════════════════ */
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const makeFadeUp = (delay: number, reduceMotion: boolean) => ({
  hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.75, delay, ease },
  },
});

const makeFadeIn = (delay: number, reduceMotion: boolean) => ({
  hidden: reduceMotion ? { opacity: 1 } : { opacity: 0 },
  visible: {
    opacity: 1,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.85, delay, ease },
  },
});

/* ═══════════════════════════════════════════════════════════════════════
   ORNAMENTAL DIVIDERS (Recreated as crisp inline vector SVG)
═══════════════════════════════════════════════════════════════════════ */

/** Top double-rule + curved serif flare + hollow 4-point diamond star */
function LabelOrnament() {
  return (
    <svg
      viewBox="0 0 280 20"
      fill="none"
      className="w-[220px] sm:w-[270px] h-[18px] mx-auto mt-2.5 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Upper horizontal lines flanking center diamond */}
      <line
        x1="0"
        y1="8"
        x2="128"
        y2="8"
        stroke="url(#about-gold-left)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <line
        x1="152"
        y1="8"
        x2="280"
        y2="8"
        stroke="url(#about-gold-right)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Lower shorter lines curving gently downward around the diamond base */}
      <path
        d="M 32,11.5 L 122,11.5 Q 130,11.5 132.5,16.5"
        stroke="url(#about-gold-left)"
        strokeWidth="0.85"
        strokeOpacity="0.8"
        strokeLinecap="round"
      />
      <path
        d="M 248,11.5 L 158,11.5 Q 150,11.5 147.5,16.5"
        stroke="url(#about-gold-right)"
        strokeWidth="0.85"
        strokeOpacity="0.8"
        strokeLinecap="round"
      />
      {/* Hollow 4-point diamond star */}
      <path
        d="M 140,1.5 L 143,7 L 148.5,9 L 143,11 L 140,16.5 L 137,11 L 131.5,9 L 137,7 Z"
        stroke="#C6A16A"
        strokeWidth="1.15"
        strokeLinejoin="round"
        fill="none"
      />

      <defs>
        <linearGradient id="about-gold-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A16A" stopOpacity="0.1" />
          <stop offset="25%" stopColor="#C6A16A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C6A16A" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="about-gold-right" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A16A" stopOpacity="0.95" />
          <stop offset="75%" stopColor="#C6A16A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C6A16A" stopOpacity="0.1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Central scrollwork fleuron between introduction and closing line */
function FleuronDivider() {
  return (
    <svg
      viewBox="0 0 220 22"
      fill="none"
      className="w-[185px] sm:w-[220px] h-[20px] mx-auto my-5 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Fading hairline arms */}
      <line
        x1="0"
        y1="10"
        x2="68"
        y2="10"
        stroke="url(#fleuron-left)"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <line
        x1="152"
        y1="10"
        x2="220"
        y2="10"
        stroke="url(#fleuron-right)"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      {/* Left outward S-scroll spiral */}
      <path
        d="M 109.5,11.5 C 109,5.5 103,2.8 96,4.8 C 90,6.5 87,12.2 81,12.2 C 77,12.2 75.5,9.6 77,7.6 C 78.2,6 80.4,6.9 79.9,8.7"
        stroke="#C6A16A"
        strokeWidth="1.05"
        strokeOpacity="0.9"
        strokeLinecap="round"
      />
      {/* Right mirrored outward S-scroll spiral */}
      <path
        d="M 110.5,11.5 C 111,5.5 117,2.8 124,4.8 C 130,6.5 133,12.2 139,12.2 C 143,12.2 144.5,9.6 143,7.6 C 141.8,6 139.6,6.9 140.1,8.7"
        stroke="#C6A16A"
        strokeWidth="1.05"
        strokeOpacity="0.9"
        strokeLinecap="round"
      />
      {/* Symmetric tucked inner leaf accents */}
      <path
        d="M 105.5,11 C 102,10.5 98.5,12 97,14.5 C 99.8,14.2 103,12.8 105.5,11 Z"
        fill="#C6A16A"
        fillOpacity="0.8"
      />
      <path
        d="M 114.5,11 C 118,10.5 121.5,12 123,14.5 C 120.2,14.2 117,12.8 114.5,11 Z"
        fill="#C6A16A"
        fillOpacity="0.8"
      />
      {/* Central hanging teardrop finial */}
      <path
        d="M 110,12.5 C 111.5,15 111.5,17.8 110,18.8 C 108.5,17.8 108.5,15 110,12.5 Z"
        fill="#C6A16A"
        fillOpacity="0.88"
      />

      <defs>
        <linearGradient id="fleuron-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A16A" stopOpacity="0" />
          <stop offset="100%" stopColor="#C6A16A" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="fleuron-right" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A16A" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C6A16A" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Subtle wide double-line stepped Western bracket frame along bottom edge */
function BottomBracketRule() {
  return (
    <svg
      viewBox="0 0 1200 22"
      preserveAspectRatio="none"
      fill="none"
      className="w-full h-[18px] mt-7 sm:mt-8 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Outer stepped bracket line */}
      <path
        d="M 2,1 L 2,14 L 10,18 L 588,18 L 600,13 L 612,18 L 1190,18 L 1198,14 L 1198,1"
        stroke="#C6A16A"
        strokeWidth="0.8"
        strokeOpacity="0.45"
        vectorEffect="non-scaling-stroke"
      />
      {/* Inner delicate parallel hairline */}
      <path
        d="M 14,13.5 L 586,13.5 M 614,13.5 L 1186,13.5"
        stroke="#C6A16A"
        strokeWidth="0.55"
        strokeOpacity="0.28"
        vectorEffect="non-scaling-stroke"
      />
      {/* Center diamond pip */}
      <polygon
        points="600,10 604,14 600,18 596,14"
        fill="#17100D"
        stroke="#C6A16A"
        strokeWidth="0.75"
        strokeOpacity="0.6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   MAIN ABOUT SECTION COMPONENT
   Intentionally compact single-column editorial band bridging Hero & Projects.
═══════════════════════════════════════════════════════════════════════ */
export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px 0px" });
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About section"
      className="relative z-10 w-full overflow-x-hidden scroll-mt-20"
    >
      {/* Subtle top hairline separating Hero from About */}
      <div
        aria-hidden="true"
        className="w-full h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(198,161,106,0.22) 15%, rgba(198,161,106,0.22) 85%, transparent)",
        }}
      />

      {/* Same horizontal container alignment (`max-w-7xl mx-auto px-6`) as ProjectsSection */}
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-4 sm:pt-16 sm:pb-5">
        <div className="max-w-[700px] mx-auto flex flex-col items-center text-center">
          {/* Small decorative uppercase label with flanking lines */}
          <motion.div
            variants={makeFadeUp(0, reduceMotion)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col items-center"
          >
            <div className="flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-10 sm:w-16 shrink-0"
                style={{
                  background: "linear-gradient(to left, #C6A16A, transparent)",
                }}
              />
              <p
                className="font-rye text-[10px] sm:text-[11px] uppercase tracking-[0.26em] select-none"
                style={{ color: "#C6A16A", opacity: 0.85 }}
              >
                CHAPTER II / THE PERSON BEHIND
              </p>
              <span
                aria-hidden="true"
                className="h-px w-10 sm:w-16 shrink-0"
                style={{
                  background: "linear-gradient(to right, #C6A16A, transparent)",
                }}
              />
            </div>
            <LabelOrnament />
          </motion.div>

          {/* Single-paragraph Cormorant Garamond introduction */}
          <motion.p
            variants={makeFadeUp(0.1, reduceMotion)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="font-cormorant mt-5 sm:mt-6 font-normal leading-[1.45]"
            style={{
              fontSize: "clamp(1.25rem, 2.15vw, 1.78rem)",
              color: "#F0E2C5",
            }}
          >
            I&apos;m a Computer Science student at IIIT Nagpur who enjoys building
            useful software and understanding how things work beneath the surface.
          </motion.p>

          {/* Decorative scrollwork divider + italic closing line */}
          <motion.div
            variants={makeFadeUp(0.2, reduceMotion)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="w-full flex flex-col items-center"
          >
            <FleuronDivider />
            <p
              className="font-cormorant italic leading-relaxed"
              style={{
                fontSize: "clamp(1rem, 1.35vw, 1.18rem)",
                color: "#C5B69D",
                letterSpacing: "0.02em",
              }}
            >
              Always curious. Always building.
            </p>
          </motion.div>
        </div>

        {/* Bottom Western stepped bracket transition into Projects */}
        <motion.div
          variants={makeFadeIn(0.26, reduceMotion)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <BottomBracketRule />
        </motion.div>
      </div>
    </section>
  );
}
