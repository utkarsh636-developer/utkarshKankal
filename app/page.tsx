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

        {/* ── Contact ─────────────────────────────────────────────── */}
        <ContactSection />
      </div>
    </main>
  );
}
