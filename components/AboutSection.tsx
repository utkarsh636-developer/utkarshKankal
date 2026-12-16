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

/** Top double-rule + central 4-point diamond star under "A LITTLE ABOUT ME" */
function LabelOrnament() {
  return (
    <svg
      viewBox="0 0 280 18"
      fill="none"
      className="w-[210px] sm:w-[260px] h-[16px] mx-auto mt-2.5 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Primary horizontal lines flanking center diamond */}
      <line
        x1="0"
        y1="7"
        x2="128"
        y2="7"
        stroke="url(#about-gold-left)"
        strokeWidth="0.9"
      />
      <line
        x1="152"
        y1="7"
        x2="280"
        y2="7"
        stroke="url(#about-gold-right)"
        strokeWidth="0.9"
      />
      {/* Secondary hairline accent underneath */}
      <line
        x1="46"
        y1="10.5"
        x2="132"
        y2="10.5"
        stroke="url(#about-gold-left)"
        strokeWidth="0.55"
        strokeOpacity="0.6"
      />
      <line
        x1="148"
        y1="10.5"
        x2="234"
        y2="10.5"
        stroke="url(#about-gold-right)"
        strokeWidth="0.55"
        strokeOpacity="0.6"
      />
      {/* Center 4-point diamond star */}
      <path
        d="M 140,1.5 L 142.2,5.8 L 146.5,8 L 142.2,10.2 L 140,14.5 L 137.8,10.2 L 133.5,8 L 137.8,5.8 Z"
        stroke="#C6A16A"
        strokeWidth="0.85"
        fill="#17100D"
      />
      <circle cx="140" cy="8" r="1.1" fill="#C6A16A" />

      <defs>
        <linearGradient id="about-gold-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A16A" stopOpacity="0" />
          <stop offset="45%" stopColor="#C6A16A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#C6A16A" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="about-gold-right" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A16A" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#C6A16A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#C6A16A" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Central scrollwork fleuron between introduction and closing line */
function FleuronDivider() {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      className="w-[175px] sm:w-[210px] h-[16px] mx-auto my-5 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Fading hairline arms */}
      <line
        x1="0"
        y1="9"
        x2="86"
        y2="9"
        stroke="url(#fleuron-left)"
        strokeWidth="0.75"
      />
      <line
        x1="134"
        y1="9"
        x2="220"
        y2="9"
        stroke="url(#fleuron-right)"
        strokeWidth="0.75"
      />
      {/* Symmetric vintage scrollwork flourish */}
      <path
        d="M 92,9 C 95,4 102,4 104,8.5 C 105,11 102,13 100,11.5 C 98.5,10.2 100,8 102.5,8.5"
        stroke="#C6A16A"
        strokeWidth="0.8"
        strokeOpacity="0.82"
        strokeLinecap="round"
      />
      <path
        d="M 128,9 C 125,4 118,4 116,8.5 C 115,11 118,13 120,11.5 C 121.5,10.2 120,8 117.5,8.5"
        stroke="#C6A16A"
        strokeWidth="0.8"
        strokeOpacity="0.82"
        strokeLinecap="round"
      />
      {/* Central bud */}
      <path
        d="M 106,9.5 C 108,5 112,5 114,9.5 C 112,13.5 108,13.5 106,9.5 Z"
        stroke="#C6A16A"
        strokeWidth="0.8"
        fill="#17100D"
      />
      <circle cx="110" cy="9.2" r="1" fill="#C6A16A" fillOpacity="0.85" />

      <defs>
        <linearGradient id="fleuron-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A16A" stopOpacity="0" />
          <stop offset="100%" stopColor="#C6A16A" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="fleuron-right" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A16A" stopOpacity="0.7" />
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
          {/* Small decorative uppercase label */}
          <motion.div
            variants={makeFadeUp(0, reduceMotion)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <p
              className="font-rye text-[10px] sm:text-[11px] uppercase tracking-[0.26em] select-none"
              style={{ color: "#C6A16A", opacity: 0.85 }}
            >
              CHAPTER II / THE PERSON BEHIND
            </p>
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
