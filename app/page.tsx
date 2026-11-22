import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />

      {/* ── Placeholder sections so nav links work ─────────────── */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--bg-dark)" }}
        aria-label="About section"
      >
        <p
          className="font-rye text-sm tracking-widest uppercase"
          style={{ color: "var(--muted)" }}
        >
          About — Coming Soon
        </p>
      </section>

      <section
        id="projects"
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--bg-deep)" }}
        aria-label="Projects section"
      >
        <p
          className="font-rye text-sm tracking-widest uppercase"
          style={{ color: "var(--muted)" }}
        >
          Projects — Coming Soon
        </p>
      </section>

      <section
        id="skills"
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--bg-dark)" }}
        aria-label="Skills section"
      >
        <p
          className="font-rye text-sm tracking-widest uppercase"
          style={{ color: "var(--muted)" }}
        >
          Skills — Coming Soon
        </p>
      </section>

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
