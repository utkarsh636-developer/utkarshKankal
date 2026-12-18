"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight, FileText, Loader2 } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════
   PORTFOLIO CONTACT & ASSET CONFIGURATION
   - Email, LinkedIn, and GitHub URLs verified from user's resume.pdf.
   - Resume served from `/public/Utkarsh_Kankal_Resume.pdf` (matches Navbar.tsx).
   - Dispatch API endpoint served by App Router at `/api/contact`.
═══════════════════════════════════════════════════════════════════════ */
const CONTACT_EMAIL = "utkarsh63.kankal@gmail.com";
const GITHUB_URL = "https://github.com/utkarsh636-developer";
const LINKEDIN_URL = "https://www.linkedin.com/in/utkarsh-kankal-200152350/";
const RESUME_URL = "/Utkarsh_Kankal_Resume.pdf";
const DISPATCH_ENDPOINT = "/api/contact";

/* ═══════════════════════════════════════════════════════════════════════
   ANIMATION PRESETS
   Matches HeroSection / ProjectsSection / SkillsSection easing & reduced-motion support.
═══════════════════════════════════════════════════════════════════════ */
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0, distance = 22) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease },
  },
});

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.95, delay, ease },
  },
});

/* ═══════════════════════════════════════════════════════════════════════
   ANTIQUE TELEGRAPH KEY ILLUSTRATION (Crisp SVG for Contact Info Panel)
═══════════════════════════════════════════════════════════════════════ */
function TelegraphKeySVG() {
  return (
    <svg
      viewBox="0 0 160 88"
      fill="none"
      className="w-[132px] sm:w-[152px] h-auto select-none pointer-events-none"
      role="img"
      aria-label="Antique telegraph key line illustration"
    >
      {/* Ground shadow ellipse */}
      <ellipse
        cx="84"
        cy="76"
        rx="64"
        ry="5.5"
        fill="#0D0806"
        fillOpacity="0.65"
      />

      {/* Base wooden/brass plate (isometric bevel) */}
      <polygon
        points="28,64 134,54 146,64 42,74"
        fill="#1F1510"
        stroke="#C6A16A"
        strokeWidth="0.85"
        strokeOpacity="0.85"
      />
      <polygon
        points="28,64 42,74 42,79 28,69"
        fill="#140D0A"
        stroke="#C6A16A"
        strokeWidth="0.75"
        strokeOpacity="0.7"
      />
      <polygon
        points="42,74 146,64 146,69 42,79"
        fill="#19110D"
        stroke="#C6A16A"
        strokeWidth="0.75"
        strokeOpacity="0.8"
      />

      {/* Right binding posts & terminal screws */}
      <g transform="translate(120, 48)">
        <rect x="0" y="6" width="8" height="10" rx="1" fill="#1A110C" stroke="#C6A16A" strokeWidth="0.75" />
        <ellipse cx="4" cy="6" rx="5" ry="2.2" fill="#261711" stroke="#C6A16A" strokeWidth="0.75" />
        <line x1="4" y1="0" x2="4" y2="6" stroke="#C6A16A" strokeWidth="0.8" />
        <ellipse cx="4" cy="1" rx="3" ry="1.2" fill="#C6A16A" fillOpacity="0.4" stroke="#C6A16A" strokeWidth="0.6" />
      </g>
      <g transform="translate(108, 53)">
        <rect x="0" y="6" width="7" height="8" rx="1" fill="#1A110C" stroke="#C6A16A" strokeWidth="0.7" />
        <ellipse cx="3.5" cy="6" rx="4.5" ry="1.8" fill="#261711" stroke="#C6A16A" strokeWidth="0.7" />
      </g>

      {/* Contact anvil beneath lever */}
      <g transform="translate(56, 54)">
        <rect x="0" y="4" width="12" height="8" fill="#1B120E" stroke="#C6A16A" strokeWidth="0.75" />
        <ellipse cx="6" cy="4" rx="6" ry="2" fill="#261711" stroke="#C6A16A" strokeWidth="0.75" />
        <line x1="6" y1="-2" x2="6" y2="4" stroke="#F0E2C5" strokeWidth="0.8" strokeOpacity="0.8" />
      </g>

      {/* Center fulcrum trunnion bridge */}
      <g transform="translate(82, 38)">
        <path
          d="M 2,26 L 2,8 L 16,6 L 16,24"
          stroke="#C6A16A"
          strokeWidth="0.85"
          fill="#1B120E"
          fillOpacity="0.85"
        />
        <circle cx="9" cy="10" r="3" fill="#17100D" stroke="#C6A16A" strokeWidth="0.8" />
        {/* Top adjustment thumbscrew */}
        <line x1="9" y1="-3" x2="9" y2="6" stroke="#C6A16A" strokeWidth="0.85" />
        <ellipse cx="9" cy="-3" rx="5" ry="1.8" fill="#261711" stroke="#C6A16A" strokeWidth="0.75" />
      </g>

      {/* Horizontal lever arm */}
      <path
        d="M 38,44 L 116,37 L 116,42 L 38,49 Z"
        fill="#241812"
        stroke="#C6A16A"
        strokeWidth="0.9"
      />
      {/* Brass highlight line along lever */}
      <line
        x1="40"
        y1="46"
        x2="114"
        y2="39"
        stroke="#F0E2C5"
        strokeWidth="0.45"
        strokeOpacity="0.55"
      />

      {/* Tension spring coil near rear */}
      <path
        d="M 102,42 L 102,56 M 99,45 L 105,47 M 99,48 L 105,50 M 99,51 L 105,53"
        stroke="#C6A16A"
        strokeWidth="0.7"
        strokeOpacity="0.75"
      />

      {/* Telegraph circuit switch arm at left-front */}
      <path
        d="M 52,58 L 68,52"
        stroke="#C6A16A"
        strokeWidth="0.7"
        strokeOpacity="0.65"
      />

      {/* Circular ivory/brass finger knob on left */}
      <g transform="translate(22, 33)">
        <line x1="16" y1="12" x2="16" y2="17" stroke="#C6A16A" strokeWidth="1" />
        {/* Knob lower collar */}
        <ellipse cx="16" cy="11" rx="11" ry="3.8" fill="#1A110C" stroke="#C6A16A" strokeWidth="0.85" />
        {/* Knob top cap */}
        <ellipse cx="16" cy="7.5" rx="13" ry="4.5" fill="#2B1C14" stroke="#F0E2C5" strokeWidth="0.85" strokeOpacity="0.82" />
        <ellipse cx="16" cy="7" rx="8" ry="2.4" stroke="#C6A16A" strokeWidth="0.5" strokeOpacity="0.55" />
      </g>

      {/* Morse pulse indicator waves */}
      <path
        d="M 134,34 C 139,30 144,30 148,34"
        stroke="#C6A16A"
        strokeWidth="0.6"
        strokeOpacity="0.4"
        strokeDasharray="2,2"
      />
      <path
        d="M 136,28 C 142,23 148,23 153,28"
        stroke="#C6A16A"
        strokeWidth="0.5"
        strokeOpacity="0.28"
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   4-POINT CORNER STAR ORNAMENT (Used in Dispatch Frame & Footer)
═══════════════════════════════════════════════════════════════════════ */
function FourPointStar({
  className = "w-3 h-3",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`${className} select-none pointer-events-none`}
      aria-hidden="true"
    >
      <path
        d="M 12,1 L 14.2,9.8 L 23,12 L 14.2,14.2 L 12,23 L 9.8,14.2 L 1,12 L 9.8,9.8 Z"
        fill={filled ? "#F0E2C5" : "#C6A16A"}
        fillOpacity={filled ? 0.78 : 0.65}
        stroke="#C6A16A"
        strokeWidth="0.7"
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   MINI SERIAL BARCODE / MEASUREMENT TICK STRIP (Engraved detail)
═══════════════════════════════════════════════════════════════════════ */
function EngravedSerialTicks({ className = "" }: { className?: string }) {
  const widths = [1, 2, 1, 1, 2, 1, 3, 1, 1, 2, 1, 1, 2];
  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center gap-[1.5px] opacity-35 select-none pointer-events-none ${className}`}
    >
      {widths.map((w, idx) => (
        <span
          key={idx}
          style={{
            width: w,
            height: idx % 4 === 0 ? 7 : 5,
            background: "#C6A16A",
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   FORM VALIDATION TYPES
═══════════════════════════════════════════════════════════════════════ */
interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type SubmitState = "idle" | "submitting" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ═══════════════════════════════════════════════════════════════════════
   MAIN CONTACT SECTION COMPONENT — "NEW DISPATCH"
═══════════════════════════════════════════════════════════════════════ */
export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px 0px" });

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [hpField, setHpField] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (submitState === "success" || submitState === "error") {
      setSubmitState("idle");
      setFeedback("");
    }
  };

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name) {
      next.name = "Please enter your name.";
    } else if (name.length > 100) {
      next.name = "Name must be 100 characters or fewer.";
    }

    if (!email) {
      next.email = "Please enter your email address.";
    } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
      next.email = "Please enter a valid email address.";
    }

    if (!subject) {
      next.subject = "Please enter a subject.";
    } else if (subject.length > 150) {
      next.subject = "Subject must be 150 characters or fewer.";
    }

    if (!message) {
      next.message = "Please write a message before sending.";
    } else if (message.length < 10) {
      next.message = "Please include at least 10 characters in your message.";
    } else if (message.length > 3000) {
      next.message = "Message must be 3000 characters or fewer.";
    }

    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState === "submitting") return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState("error");
      setFeedback("Please review the highlighted fields before transmitting.");
      return;
    }

    setSubmitState("submitting");
    setFeedback("");

    try {
      const response = await fetch(DISPATCH_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          hp_field: hpField,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitState("error");
        setFeedback(
          data?.error ??
            "Unable to transmit your dispatch right now. Please try again or reach out directly via email."
        );
        return;
      }

      setSubmitState("success");
      setFeedback(
        data.message ??
          "Dispatch received. Thank you for reaching out — I will reply soon."
      );
      setValues({ name: "", email: "", subject: "", message: "" });
      setHpField("");
      setErrors({});
    } catch {
      setSubmitState("error");
      setFeedback(
        "Unable to transmit your dispatch right now. Please try again or reach out directly via email."
      );
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Chapter V — The Correspondence: Contact"
      className="relative z-10 w-full overflow-x-hidden scroll-mt-10 lg:min-h-[100svh] flex flex-col justify-between"
    >
      {/* ════════════════════════════════════════════════════════════════
          MAIN CONTENT CONTAINER — exact horizontal bounds as Projects & Skills
      ════════════════════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-start px-6 pt-16 pb-10 lg:pt-20 lg:pb-8">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12 xl:gap-16 w-full">
          {/* ────────────────────────────────────────────────────────────
              LEFT COLUMN (~52% width)
          ──────────────────────────────────────────────────────────── */}
          <div className="w-full lg:w-[52%] flex flex-col">
            {/* Chapter Label */}
            <motion.div
              variants={fadeIn(0)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="flex items-center gap-3 mb-3.5"
            >
              <span
                className="font-rye uppercase text-[10px] sm:text-[11px] tracking-[0.26em] select-none"
                style={{ color: "#C6A16A", opacity: 0.85 }}
              >
                CHAPTER V / THE CORRESPONDENCE
              </span>
              <span
                className="h-px flex-1 max-w-[64px]"
                style={{
                  background: "linear-gradient(to right, #C6A16A, transparent)",
                }}
              />
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              variants={fadeUp(0.08)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="font-rye uppercase leading-[1.02] tracking-tight"
              style={{ fontSize: "clamp(2rem, 3.25vw, 3.25rem)" }}
            >
              <span className="block text-[#F0E2C5]">LET&apos;S WRITE</span>
              <span className="block text-[#F0E2C5] mt-1">THE NEXT</span>
              <span className="block mt-1" style={{ color: "#9F3025" }}>
                CHAPTER.
              </span>
            </motion.h2>

            {/* Supporting Paragraph */}
            <motion.p
              variants={fadeUp(0.16)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="font-cormorant mt-5 leading-relaxed max-w-[495px]"
              style={{
                fontSize: "clamp(1.08rem, 1.45vw, 1.28rem)",
                color: "rgba(240,226,197,0.86)",
              }}
            >
              Have an idea, an opportunity, or just want to talk about technology?
              I&apos;m always open to meaningful conversations and interesting
              collaborations.
            </motion.p>

            {/* ── ADDITION 1 (Availability Stamp) + ADDITION 2 (Resume Button) ── */}
            <motion.div
              variants={fadeUp(0.22)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-5 flex flex-wrap items-stretch gap-3"
            >
              {/* Internship Availability Stamp */}
              <div
                className="relative flex items-center gap-3 px-3.5 py-2 rounded-[2px]"
                style={{
                  border: "1px solid rgba(198,161,106,0.42)",
                  background: "rgba(30,20,15,0.75)",
                }}
              >
                <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#C6A16A]/70 pointer-events-none" aria-hidden="true" />
                <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#C6A16A]/70 pointer-events-none" aria-hidden="true" />

                {/* Subtle antique-gold status dot */}
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: "#C6A16A",
                    boxShadow: "0 0 0 3px rgba(198,161,106,0.16)",
                  }}
                />
                <span className="font-rye text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#F0E2C5] leading-none">
                  OPEN TO INTERNSHIPS
                </span>
              </div>

              {/* Compact Resume Action */}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[2px] font-rye text-[11px] uppercase tracking-[0.14em] text-[#F0E2C5] transition-colors duration-300 hover:bg-[#C6A16A]/15 hover:border-[#F0E2C5]/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A16A]"
                style={{
                  border: "1px solid rgba(198,161,106,0.55)",
                  background: "rgba(23,16,13,0.65)",
                }}
                aria-label="View my resume PDF in a new tab"
              >
                <FileText
                  size={13}
                  strokeWidth={1.8}
                  className="text-[#C6A16A] transition-colors duration-300 group-hover:text-[#F0E2C5]"
                  aria-hidden="true"
                />
                <span>VIEW MY RESUME</span>
                <ArrowUpRight
                  size={13}
                  strokeWidth={2}
                  className="text-[#C6A16A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F0E2C5]"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* ── CONTACT INFORMATION PANEL (Dark engraved plate + telegraph key) ── */}
            <motion.div
              variants={fadeUp(0.28)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="relative mt-6 p-5 sm:px-6 sm:py-5 rounded-[2px] overflow-hidden"
              style={{
                border: "1px solid rgba(198,161,106,0.34)",
                background:
                  "linear-gradient(150deg, rgba(35,23,18,0.88) 0%, rgba(21,14,11,0.94) 100%)",
              }}
            >
              {/* Fine engraved corner crosshairs */}
              <span className="absolute top-1.5 left-1.5 text-[9px] leading-none text-[#C6A16A]/45 select-none pointer-events-none" aria-hidden="true">+</span>
              <span className="absolute bottom-1.5 left-1.5 text-[9px] leading-none text-[#C6A16A]/45 select-none pointer-events-none" aria-hidden="true">+</span>
              <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#C6A16A]/65 pointer-events-none" aria-hidden="true" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#C6A16A]/65 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#C6A16A]/65 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#C6A16A]/65 pointer-events-none" aria-hidden="true" />

              {/* Subtle top-right target crosshair mark */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block absolute top-3 right-3 w-4 h-4 opacity-40 pointer-events-none"
              >
                <circle cx="12" cy="12" r="7" stroke="#C6A16A" strokeWidth="0.8" />
                <circle cx="12" cy="12" r="2" fill="#C6A16A" />
                <line x1="12" y1="1" x2="12" y2="23" stroke="#C6A16A" strokeWidth="0.6" />
                <line x1="1" y1="12" x2="23" y2="12" stroke="#C6A16A" strokeWidth="0.6" />
              </svg>

              {/* Top & bottom subtle serial tick strips */}
              <EngravedSerialTicks className="hidden sm:inline-flex absolute top-2 left-1/2 -translate-x-1/2" />
              <EngravedSerialTicks className="hidden sm:inline-flex absolute bottom-2 left-1/2 -translate-x-1/2" />

              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                {/* Left details: Email + Socials */}
                <div className="flex-1 min-w-0">
                  <p className="font-rye text-[11px] uppercase tracking-[0.16em] text-[#C6A16A]">
                    SEND A MESSAGE
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-inter inline-block mt-1 text-sm sm:text-[15px] text-[#F0E2C5] hover:text-[#DEC08A] transition-colors duration-300 break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>

                  <div
                    className="my-3 h-px w-full max-w-[230px]"
                    style={{ background: "rgba(198,161,106,0.22)" }}
                  />

                  <p className="font-rye text-[11px] uppercase tracking-[0.16em] text-[#C6A16A]">
                    FIND ME ELSEWHERE
                  </p>
                  <div className="mt-1 flex items-center gap-2 font-inter text-sm sm:text-[15px]">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F0E2C5] underline decoration-[#C6A16A]/55 underline-offset-4 hover:text-[#DEC08A] hover:decoration-[#DEC08A] transition-colors duration-300"
                    >
                      GitHub
                    </a>
                    <span className="text-[#C6A16A]/65 select-none" aria-hidden="true">
                      ·
                    </span>
                    {LINKEDIN_URL ? (
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F0E2C5] underline decoration-[#C6A16A]/55 underline-offset-4 hover:text-[#DEC08A] hover:decoration-[#DEC08A] transition-colors duration-300"
                      >
                        LinkedIn
                      </a>
                    ) : (
                      <span
                        title="Configure LINKEDIN_URL in ContactSection.tsx"
                        className="text-[#C5B69D]/75 underline decoration-[#C6A16A]/35 underline-offset-4 cursor-default"
                      >
                        LinkedIn
                      </span>
                    )}
                  </div>
                </div>

                {/* Right side: Antique telegraph key SVG */}
                <div className="shrink-0 self-end sm:self-center pr-1">
                  <TelegraphKeySVG />
                </div>
              </div>
            </motion.div>
          </div>

          {/* ────────────────────────────────────────────────────────────
              RIGHT COLUMN (~48% width) — FRAMED "NEW DISPATCH" FORM
          ──────────────────────────────────────────────────────────── */}
          <motion.div
            variants={fadeUp(0.16, 26)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="w-full lg:w-[48%]"
          >
            <div
              className="relative p-6 sm:p-7 xl:p-8 rounded-[2px]"
              style={{
                background:
                  "linear-gradient(170deg, rgba(35,24,18,0.92) 0%, rgba(24,16,12,0.96) 100%)",
                border: "1px solid rgba(198,161,106,0.42)",
              }}
            >
              {/* Inner decorative double border */}
              <div
                aria-hidden="true"
                className="absolute inset-[7px] border border-[#C6A16A]/28 pointer-events-none rounded-[1px]"
              />

              {/* Four corner star ornaments */}
              <FourPointStar className="absolute top-[11px] left-[11px] w-3 h-3" />
              <FourPointStar className="absolute top-[11px] right-[11px] w-3 h-3" />
              <FourPointStar className="absolute bottom-[11px] left-[11px] w-3 h-3" />
              <FourPointStar className="absolute bottom-[11px] right-[11px] w-3 h-3" />

              {/* Form Header */}
              <div className="relative z-10 text-center pb-3.5 mb-4 border-b border-[#C6A16A]/30">
                <h3 className="font-rye uppercase text-xl sm:text-[22px] tracking-[0.14em] text-[#F0E2C5]">
                  NEW DISPATCH
                </h3>
              </div>

              {/* Controlled Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 flex flex-col gap-3.5"
              >
                {/* Honeypot anti-bot field (hidden from users, assistive tech, and browser autofill) */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
                >
                  <label htmlFor="dispatch-hp">Leave blank</label>
                  <input
                    id="dispatch-hp"
                    name="hp_field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="new-password"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    data-form-type="other"
                    value={hpField}
                    onChange={(e) => setHpField(e.target.value)}
                  />
                </div>

                {/* YOUR NAME */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="dispatch-name"
                      className="font-rye uppercase text-[11px] tracking-[0.12em] text-[#DEC08A]"
                    >
                      YOUR NAME
                    </label>
                    <EngravedSerialTicks />
                  </div>
                  <input
                    id="dispatch-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 rounded-[2px] font-inter text-sm text-[#F0E2C5] placeholder:text-[#8A7A68] transition-colors duration-200 focus:outline-none focus:border-[#C6A16A]"
                    style={{
                      background: "rgba(18,12,9,0.88)",
                      border: errors.name
                        ? "1px solid #9F3025"
                        : "1px solid rgba(198,161,106,0.24)",
                    }}
                  />
                  {errors.name && (
                    <p className="font-inter text-[11px] text-[#D86A5F] mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* YOUR EMAIL */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="dispatch-email"
                      className="font-rye uppercase text-[11px] tracking-[0.12em] text-[#DEC08A]"
                    >
                      YOUR EMAIL
                    </label>
                    <EngravedSerialTicks />
                  </div>
                  <input
                    id="dispatch-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="Enter your email address"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 rounded-[2px] font-inter text-sm text-[#F0E2C5] placeholder:text-[#8A7A68] transition-colors duration-200 focus:outline-none focus:border-[#C6A16A]"
                    style={{
                      background: "rgba(18,12,9,0.88)",
                      border: errors.email
                        ? "1px solid #9F3025"
                        : "1px solid rgba(198,161,106,0.24)",
                    }}
                  />
                  {errors.email && (
                    <p className="font-inter text-[11px] text-[#D86A5F] mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* SUBJECT */}
                <div>
                  <label
                    htmlFor="dispatch-subject"
                    className="block font-rye uppercase text-[11px] tracking-[0.12em] text-[#DEC08A] mb-1.5"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="dispatch-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    placeholder="What would you like to discuss?"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full px-3.5 py-2.5 rounded-[2px] font-inter text-sm text-[#F0E2C5] placeholder:text-[#8A7A68] transition-colors duration-200 focus:outline-none focus:border-[#C6A16A]"
                    style={{
                      background: "rgba(18,12,9,0.88)",
                      border: errors.subject
                        ? "1px solid #9F3025"
                        : "1px solid rgba(198,161,106,0.24)",
                    }}
                  />
                  {errors.subject && (
                    <p className="font-inter text-[11px] text-[#D86A5F] mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* YOUR MESSAGE */}
                <div>
                  <label
                    htmlFor="dispatch-message"
                    className="block font-rye uppercase text-[11px] tracking-[0.12em] text-[#DEC08A] mb-1.5"
                  >
                    YOUR MESSAGE
                  </label>
                  <textarea
                    id="dispatch-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full min-h-[108px] px-3.5 py-2.5 rounded-[2px] font-inter text-sm text-[#F0E2C5] placeholder:text-[#8A7A68] resize-y transition-colors duration-200 focus:outline-none focus:border-[#C6A16A]"
                    style={{
                      background: "rgba(18,12,9,0.88)",
                      border: errors.message
                        ? "1px solid #9F3025"
                        : "1px solid rgba(198,161,106,0.24)",
                    }}
                  />
                  {errors.message && (
                    <p className="font-inter text-[11px] text-[#D86A5F] mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submission Feedback */}
                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="px-3 py-2 rounded-[2px] font-inter text-xs leading-relaxed"
                    style={{
                      border:
                        submitState === "success"
                          ? "1px solid rgba(198,161,106,0.55)"
                          : "1px solid rgba(159,48,37,0.7)",
                      background:
                        submitState === "success"
                          ? "rgba(198,161,106,0.1)"
                          : "rgba(159,48,37,0.14)",
                      color: submitState === "success" ? "#F0E2C5" : "#F3B6AF",
                    }}
                  >
                    {feedback}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="group relative mt-1 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-[2px] font-rye uppercase text-xs sm:text-[13px] tracking-[0.16em] text-[#F0E2C5] transition-colors duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A16A]"
                  style={{
                    backgroundColor: "#9F3025",
                    border: "1px solid rgba(198,161,106,0.35)",
                  }}
                >
                  <span className="absolute inset-0 bg-[#B6382B] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[2px]" />
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {submitState === "submitting" ? (
                      <>
                        <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                        TRANSMITTING...
                      </>
                    ) : (
                      <>
                        SEND THE DISPATCH
                        <ArrowRight
                          size={14}
                          strokeWidth={2}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </span>
                </button>
              </form>

              {/* Subtle bottom serial tick strip inside form frame */}
              <div
                aria-hidden="true"
                className="relative z-10 mt-3 flex justify-end pr-3"
              >
                <EngravedSerialTicks />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          FOOTER — Full-width divider + 3-part correspondence sign-off
      ════════════════════════════════════════════════════════════════ */}
      <footer
        className="relative z-10 w-full border-t"
        style={{
          borderColor: "rgba(198,161,106,0.28)",
          background: "rgba(19,12,9,0.55)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          {/* Left */}
          <p className="font-rye text-[11px] tracking-[0.14em] uppercase text-[#C6A16A]/85 order-2 sm:order-1">
            © 2026 UTKARSH KANKAL
          </p>

          {/* Center */}
          <div className="order-1 sm:order-2 flex flex-col items-center text-center">
            <p className="font-rye text-sm sm:text-base tracking-[0.12em] uppercase text-[#F0E2C5]">
              THE STORY CONTINUES.
            </p>
            <p className="font-cormorant italic text-sm sm:text-[15px] text-[#C5B69D]/85 mt-0.5">
              &ldquo;Until the next conversation.&rdquo;
            </p>
          </div>

          {/* Right */}
          <div className="order-3">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-1.5 font-rye text-[11px] tracking-[0.14em] uppercase text-[#C6A16A] hover:text-[#F0E2C5] transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A16A]"
              aria-label="Scroll smoothly back to top"
            >
              <span>BACK TO TOP</span>
              <ArrowUp
                size={13}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
