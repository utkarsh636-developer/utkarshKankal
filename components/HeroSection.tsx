"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import Image from "next/image";
import DustParticles from "./DustParticles";
import { ChevronDown } from "lucide-react";

/* ─── Animation helpers ─────────────────────────────────────────── */
const EASE_OUT: Transition["ease"] = [0.22, 1, 0.36, 1] as [number, number, number, number];

const makeTransition = (delay: number, duration: number, ease: Transition["ease"] = EASE_OUT): Transition =>
  ({ delay, duration, ease } as Transition);

const fadeUp = (delay = 0, duration = 0.7) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: makeTransition(delay, duration),
});

const fadeIn = (delay = 0, duration = 0.7) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: makeTransition(delay, duration, "easeOut" as Transition["ease"]),
});

/* ─── Letter-stagger heading ────────────────────────────────────── */
function AnimatedWord({
  text,
  className,
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const shouldReduce = useReducedMotion();
  if (shouldReduce) {
    return <span className={className}>{text}</span>;
  }
  return (
    <span
      className={`inline-flex overflow-hidden ${className ?? ""}`}
      aria-label={text}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={
            makeTransition(delay + i * stagger, 1.0) as Transition
          }
          className="inline-block"
          style={{ whiteSpace: "pre" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/* ─── Decorative divider ────────────────────────────────────────── */
function Divider({ delay = 0 }: { delay?: number }) {
  const shouldReduce = useReducedMotion();

  return (
    <div
      className="inline-flex items-center gap-3 sm:gap-3.5 my-4 sm:my-5"
      aria-hidden="true"
    >
      {/* Left line extending outward from center */}
      <motion.span
        initial={shouldReduce ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
        animate={shouldReduce ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
        transition={makeTransition(delay + 0.1, 0.65, EASE_OUT)}
        className="block h-[1px] w-10 sm:w-14 md:w-18 origin-right"
        style={{
          background:
            "linear-gradient(to right, transparent, #D6BD91 30%, #D6BD91 100%)",
        }}
      />

      {/* Central 4-point Western compass star */}
      <motion.div
        initial={
          shouldReduce
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.6, rotate: -35 }
        }
        animate={
          shouldReduce
            ? { opacity: 1 }
            : { opacity: 1, scale: 1, rotate: 0 }
        }
        transition={makeTransition(delay, 0.7, EASE_OUT)}
        className="flex items-center justify-center shrink-0"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <path
            d="M12 2 L13.8 10.2 L22 12 L13.8 13.8 L12 22 L10.2 13.8 L2 12 L10.2 10.2 Z"
            fill="#D6BD91"
          />
          <path
            d="M12 2 L12 12 L22 12 Z M12 22 L12 12 L2 12 Z"
            fill="#F0E2C5"
            opacity="0.6"
          />
        </svg>
      </motion.div>

      {/* Right line extending outward from center */}
      <motion.span
        initial={shouldReduce ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
        animate={shouldReduce ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
        transition={makeTransition(delay + 0.1, 0.65, EASE_OUT)}
        className="block h-[1px] w-10 sm:w-14 md:w-18 origin-left"
        style={{
          background:
            "linear-gradient(to left, transparent, #D6BD91 30%, #D6BD91 100%)",
        }}
      />
    </div>
  );
}

/* ─── CTA Buttons ───────────────────────────────────────────────── */
function CTAButtons({ delay = 0 }: { delay?: number }) {
  return (
    <>
      {/* Hidden SVG Filters for Authentic Distressed Poster Edges */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          {/* Primary button: woodblock poster print distressed edges */}
          <filter id="western-primary-distress" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.32" numOctaves="3" result="noise" seed="14" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          {/* Secondary button: hand-drawn antique certificate border */}
          <filter id="western-secondary-distress" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.2" numOctaves="2" result="noise" seed="6" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={makeTransition(delay, 0.7)}
        className="flex flex-wrap items-center gap-4 sm:gap-5 mt-4"
      >
        {/* ── 1. Primary CTA: EXPLORE MY WORK ───────────────────────── */}
        <a
          href="#projects"
          className="group relative inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 min-h-[50px] transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B92D20] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17100D]"
          aria-label="Explore My Work"
        >
          {/* Distressed SVG Background */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            preserveAspectRatio="none"
            viewBox="0 0 260 52"
            aria-hidden="true"
          >
            {/* Main distressed red block */}
            <rect
              x="1.5"
              y="1.5"
              width="257"
              height="48"
              fill="#B92D20"
              className="transition-colors duration-300 group-hover:fill-[#CE3729]"
              filter="url(#western-primary-distress)"
            />
            {/* Distressed bottom register ink stroke (from reference) */}
            <line
              x1="8"
              y1="51.5"
              x2="252"
              y2="51.5"
              stroke="#B92D20"
              strokeWidth="1.8"
              strokeDasharray="16 4 42 5 18 3 52 6 28"
              className="transition-colors duration-300 group-hover:stroke-[#CE3729] opacity-80"
              filter="url(#western-primary-distress)"
            />
          </svg>

          {/* Button Content */}
          <span className="relative z-10 inline-flex items-center font-rye text-[#F0E2C5] text-xs sm:text-[13px] tracking-[0.14em] uppercase select-none">
            EXPLORE MY WORK
            {/* Custom arrow matching reference */}
            <svg
              className="w-4 h-4 ml-2.5 transition-transform duration-300 group-hover:translate-x-1.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>

        {/* ── 2. Secondary CTA: MY STORY ────────────────────────────── */}
        <a
          href="#about"
          className="group relative inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 min-h-[50px] transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6BD91] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17100D]"
          aria-label="My Story"
        >
          {/* Subtle warm tint on hover */}
          <span
            className="absolute inset-0 bg-transparent transition-colors duration-300 group-hover:bg-[rgba(198,161,106,0.12)] pointer-events-none"
            aria-hidden="true"
          />

          {/* Distressed Hand-drawn Antique-Cream Frame */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            preserveAspectRatio="none"
            viewBox="0 0 160 52"
            aria-hidden="true"
          >
            {/* Outer hand-drawn border */}
            <rect
              x="2"
              y="2"
              width="156"
              height="48"
              fill="none"
              stroke="#D6BD91"
              strokeWidth="1.8"
              className="transition-colors duration-300 group-hover:stroke-[#F0E2C5]"
              filter="url(#western-secondary-distress)"
            />
          </svg>

          {/* Corner tick accents matching vintage Western certificate frame */}
          <span className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[#D6BD91] opacity-75 group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" aria-hidden="true" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-[#D6BD91] opacity-75 group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" aria-hidden="true" />
          <span className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-[#D6BD91] opacity-75 group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" aria-hidden="true" />
          <span className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[#D6BD91] opacity-75 group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" aria-hidden="true" />

          {/* Button Content */}
          <span className="relative z-10 inline-flex items-center font-rye text-[#F0E2C5] text-xs sm:text-[13px] tracking-[0.14em] uppercase select-none">
            MY STORY
          </span>
        </a>
      </motion.div>
    </>
  );
}

/* ─── Main Hero ─────────────────────────────────────────────────── */
export default function HeroSection() {
  const shouldReduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax: background moves slower than scroll
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? ["0%", "0%"] : ["0%", "14%"]
  );
  // Very slow zoom on bg
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? [1.0, 1.0] : [1.0, 1.08]
  );

  const handleImageLoad = useCallback(() => setLoaded(true), []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full overflow-hidden film-grain"
      style={{ height: "100svh", minHeight: "600px" }}
      aria-label="Hero section"
    >
      {/* ── Background Image with Parallax ──────────────────────── */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: bgY, scale: bgScale, transformOrigin: "center center" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={makeTransition(0, 1.4, "easeOut" as Transition["ease"])}
      >
        <Image
          src="/images/western-hero.png"
          alt="Utkarsh Kankal as a Western protagonist against a dramatic red-orange canyon sunset"
          fill
          priority
          quality={95}
          onLoad={handleImageLoad}
          className="object-cover object-[68%_center] md:object-[60%_center] transition-opacity duration-1000"
          style={{
            opacity: loaded ? 1 : 0,
          }}
          sizes="100vw"
        />
      </motion.div>

      {/* ── Gradient Overlays ────────────────────────────────────── */}
      {/* Left gradient — text readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(23,16,13,0.88) 0%, rgba(23,16,13,0.65) 35%, rgba(23,16,13,0.15) 60%, transparent 80%)",
        }}
        aria-hidden="true"
      />
      {/* Bottom gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(23,16,13,0.9) 0%, rgba(23,16,13,0.4) 18%, transparent 36%)",
        }}
        aria-hidden="true"
      />
      {/* Vignette (all edges) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(10,6,4,0.65) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Dust Particles ──────────────────────────────────────── */}
      <DustParticles />

      {/* ── Hero Content ────────────────────────────────────────── */}
      <div
        className="absolute inset-0 flex flex-col justify-center"
        style={{ zIndex: 10 }}
      >
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16 pt-20">
          <div className="max-w-xl lg:max-w-2xl">

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={makeTransition(0.5, 0.7)}
              className="inline-flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5"
            >
              {/* Left decorative line */}
              <span
                className="block h-[1px] w-8 sm:w-11 md:w-14 shrink-0"
                style={{
                  background:
                    "linear-gradient(to right, transparent, #D6BD91 30%, #D6BD91 100%)",
                }}
                aria-hidden="true"
              />

              {/* Eyebrow text */}
              <span
                className="font-rye text-[13px] sm:text-[14px] md:text-[16px] uppercase select-none whitespace-nowrap"
                style={{
                  color: "#F0E2C5",
                  letterSpacing: "0.32em",
                }}
              >
                A DEVELOPER&apos;S JOURNEY
              </span>

              {/* Right decorative line */}
              <span
                className="block h-[1px] w-8 sm:w-11 md:w-14 shrink-0"
                style={{
                  background:
                    "linear-gradient(to left, transparent, #D6BD91 30%, #D6BD91 100%)",
                }}
                aria-hidden="true"
              />
            </motion.div>

            {/* Heading */}
            <h1
              className="font-rye leading-none mb-1 tracking-tight"
              aria-label="Utkarsh Kankal"
            >
              <div
                className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
                style={{ color: "var(--ivory)", lineHeight: 1.05 }}
              >
                <AnimatedWord text="UTKARSH" delay={0.7} stagger={0.055} />
              </div>
              <div
                className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl mt-1 sm:mt-2"
                style={{ color: "var(--crimson)", lineHeight: 1.05 }}
              >
                <AnimatedWord text="KANKAL." delay={1.1} stagger={0.055} />
              </div>
            </h1>

            {/* Subtitle / Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={makeTransition(1.6, 0.7)}
              className="font-cormorant italic text-base sm:text-lg md:text-xl tracking-[0.2em] uppercase mt-5 font-semibold"
              style={{ color: "var(--secondary)" }}
            >
              Full-Stack Developer&nbsp;&nbsp;·&nbsp;&nbsp;Backend Enthusiast
            </motion.p>

            {/* Divider */}
            <Divider delay={1.9} />

            {/* Intro statement */}
            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={makeTransition(2.1, 0.7)}
              className="font-cormorant text-lg md:text-xl lg:text-2xl leading-relaxed italic"
              style={{ color: "var(--secondary)", maxWidth: 420 }}
            >
              Building things. Solving problems.
              <br />
              Writing my own story.
            </motion.p>

            {/* CTA buttons */}
            <CTAButtons delay={2.5} />
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ──────────────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-6 md:px-12 lg:px-16 pb-6 md:pb-8"
        style={{ zIndex: 10 }}
      >
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={makeTransition(3.0, 0.7, "easeOut" as Transition["ease"])}
          className="flex flex-col items-center gap-2"
        >
          <span
            className="font-rye text-[9px] tracking-[0.25em] uppercase"
            style={{ color: "var(--muted)" }}
          >
            Scroll to Discover
          </span>
          <div className="scroll-bounce" aria-hidden="true">
            <ChevronDown
              size={16}
              strokeWidth={1.5}
              style={{ color: "var(--gold)" }}
            />
          </div>
        </motion.div>

        {/* Chapter marker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={makeTransition(3.0, 0.7, "easeOut" as Transition["ease"])}
          className="font-rye text-[9px] tracking-[0.25em] uppercase"
          style={{ color: "var(--muted)" }}
          aria-label="Chapter 01: The Beginning"
        >
          01&nbsp;/&nbsp;The Beginning
        </motion.div>
      </div>
    </section>
  );
}
