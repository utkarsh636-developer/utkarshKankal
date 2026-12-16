"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home",     href: "#home",     id: "home" },
  { label: "About",    href: "#about",    id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills",   href: "#skills",   id: "skills" },
  { label: "Contact",  href: "#contact",  id: "contact" },
];

export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false);
  const [menuOpen,      setMenuOpen]      = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      lastScrollY.current = window.scrollY;

      // Detect active section based on scroll position
      const sections = ["home", "about", "projects", "skills", "contact"];
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of [...sections].reverse()) {
        const el = document.getElementById(sectionId);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionId);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(23,16,13,0.82)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(198,161,106,0.08)"
            : "1px solid transparent",
        }}
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 md:py-5"
          aria-label="Main navigation"
        >
          {/* ── Monogram Logo ─────────────────────────────────────── */}
          <a
            href="#home"
            onClick={() => setActiveSection("home")}
            className="font-rye text-2xl tracking-wider"
            style={{ color: "var(--gold)" }}
            aria-label="Utkarsh Kankal — Home"
          >
            UK<span style={{ color: "var(--ivory)" }}>.</span>
          </a>

          {/* ── Desktop Nav ───────────────────────────────────────── */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className="group relative flex flex-col items-center py-1 font-rye text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D6BD91]"
                  style={{
                    color: isActive ? "#B92D20" : "#F0E2C5",
                  }}
                >
                  <span className="transition-colors duration-300 select-none">
                    {link.label}
                  </span>

                  {/* Hand-drawn Western underline */}
                  <span
                    className={`absolute -bottom-1.5 left-0 right-0 h-[3px] transition-all duration-300 origin-left pointer-events-none ${
                      isActive
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }`}
                  >
                    <svg
                      viewBox="0 0 60 4"
                      preserveAspectRatio="none"
                      className="w-full h-full overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 2 C 12 0.8, 28 3.2, 42 1.6 C 50 1.0, 56 2.4, 60 2 C 50 3.2, 34 3.0, 18 3.4 C 8 3.6, 2 2.6, 0 2 Z"
                        fill="#D6BD91"
                      />
                    </svg>
                  </span>
                </a>
              );
            })}

            {/* Resume button matching reference styling */}
            <a
              href="/Utkarsh_Kankal_Resume.pdf"
              download="Utkarsh_Kankal_Resume.pdf"
              className="group relative inline-flex items-center gap-2.5 px-4.5 py-2 font-rye text-[11px] tracking-[0.14em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6BD91] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17100D]"
              style={{
                color: "#F0E2C5",
              }}
              aria-label="Download Resume"
            >
              {/* Hover background tint */}
              <span
                className="absolute inset-0 bg-transparent transition-colors duration-300 group-hover:bg-[rgba(198,161,106,0.12)] pointer-events-none"
                aria-hidden="true"
              />

              {/* Thin vintage border frame */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                preserveAspectRatio="none"
                viewBox="0 0 100 36"
                aria-hidden="true"
              >
                <rect
                  x="1"
                  y="1"
                  width="98"
                  height="34"
                  fill="none"
                  stroke="#D6BD91"
                  strokeWidth="1.5"
                  className="transition-colors duration-300 group-hover:stroke-[#F0E2C5]"
                />
              </svg>

              {/* Hand-drawn corner tick accents matching reference */}
              <span className="absolute top-0.5 left-0.5 w-1 h-1 border-t border-l border-[#D6BD91] opacity-75 group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" aria-hidden="true" />
              <span className="absolute top-0.5 right-0.5 w-1 h-1 border-t border-r border-[#D6BD91] opacity-75 group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-0.5 left-0.5 w-1 h-1 border-b border-l border-[#D6BD91] opacity-75 group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-0.5 right-0.5 w-1 h-1 border-b border-r border-[#D6BD91] opacity-75 group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" aria-hidden="true" />

              {/* Text on left */}
              <span className="relative z-10 select-none">
                Resume
              </span>

              {/* Download icon on right, shifts down slightly on hover */}
              <Download
                size={13}
                strokeWidth={2}
                className="relative z-10 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* ── Mobile Burger ─────────────────────────────────────── */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            style={{ color: "var(--gold)" }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* ── Mobile Slide-in Menu ─────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col"
            style={{
              background: "rgba(23,16,13,0.97)",
              backdropFilter: "blur(16px)",
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Close button row */}
            <div className="flex justify-end px-6 py-5">
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                style={{ color: "var(--gold)" }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Links */}
            <div className="flex flex-col items-center justify-center flex-1 gap-9">
              {NAV_LINKS.map((link, i) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i, duration: 0.4 }}
                    className="group relative flex flex-col items-center py-1 font-rye text-xl tracking-[0.2em] uppercase transition-colors duration-300"
                    style={{ color: isActive ? "#B92D20" : "#F0E2C5" }}
                    onClick={() => {
                      setActiveSection(link.id);
                      setMenuOpen(false);
                    }}
                  >
                    <span>{link.label}</span>
                    {/* Mobile hand-drawn Western underline */}
                    <span
                      className={`w-16 h-[3px] mt-1 transition-all duration-300 origin-left ${
                        isActive
                          ? "scale-x-100 opacity-100"
                          : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                      }`}
                    >
                      <svg
                        viewBox="0 0 60 4"
                        preserveAspectRatio="none"
                        className="w-full h-full overflow-visible"
                        aria-hidden="true"
                      >
                        <path
                          d="M0 2 C 12 0.8, 28 3.2, 42 1.6 C 50 1.0, 56 2.4, 60 2 C 50 3.2, 34 3.0, 18 3.4 C 8 3.6, 2 2.6, 0 2 Z"
                          fill="#D6BD91"
                        />
                      </svg>
                    </span>
                  </motion.a>
                );
              })}

              <motion.a
                href="/Utkarsh_Kankal_Resume.pdf"
                download="Utkarsh_Kankal_Resume.pdf"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * NAV_LINKS.length, duration: 0.4 }}
                className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-3 font-rye text-xs tracking-[0.16em] uppercase mt-4 transition-all duration-300"
                style={{ color: "#F0E2C5" }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="absolute inset-0 border border-[#D6BD91] group-hover:border-[#F0E2C5] transition-colors duration-300 pointer-events-none" />
                <span className="relative z-10">Resume</span>
                <Download size={14} strokeWidth={2} className="relative z-10 transition-transform duration-300 group-hover:translate-y-0.5" />
              </motion.a>
            </div>

            {/* Monogram at bottom */}
            <div className="flex justify-center pb-10">
              <span
                className="font-rye text-lg tracking-widest"
                style={{ color: "rgba(198,161,106,0.3)" }}
              >
                UK.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
