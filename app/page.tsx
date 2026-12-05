import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
// import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />

      {/* ── About ─────────────────────────────────────────────────── */}
      {/* <AboutSection /> */}

      {/* ── Projects ──────────────────────────────────────────────── */}
      <ProjectsSection />

      {/* ── Skills ────────────────────────────────────────────────── */}
      <SkillsSection />

      <section
        id="contact"
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--bg-deep)" }}
        aria-label="Contact section"
      >
        <p
          className="font-rye text-sm tracking-widest uppercase"
          style={{ color: "var(--muted)" }}
        >
          Contact — Coming Soon
        </p>
      </section>
    </main>
  );
}
