import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import ContinuousCartography from "@/components/ContinuousCartography";
import ContinuousSurveyRulers from "@/components/ContinuousSurveyRulers";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />

      <div className="relative" style={{ background: "var(--bg-deep)" }}>
        <ContinuousCartography />
        <ContinuousSurveyRulers />

        {/* ── About ───────────────────────────────────────────────── */}
        <AboutSection />

        {/* ── Projects ────────────────────────────────────────────── */}
        <ProjectsSection />

        {/* ── Skills ──────────────────────────────────────────────── */}
        <SkillsSection />

        {/* ── Centered divider between Skills & Contact ───────────── */}
        <div
          aria-hidden="true"
          className="relative z-10 max-w-7xl mx-auto px-6 flex justify-center"
        >
          <div
            className="w-full max-w-5xl h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(198,161,106,0.45) 20%, rgba(198,161,106,0.45) 80%, transparent)",
            }}
          />
        </div>

        {/* ── Contact ─────────────────────────────────────────────── */}
        <ContactSection />
      </div>
    </main>
  );
}
