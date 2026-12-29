import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title="Building Software That Makes an Impact"
        subtitle="Computer Science graduate focused on AI, systems, and secure software engineering."
      />
      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <div className="space-y-6 text-lg leading-8 text-slate-400">
          <p>
            I&apos;m a Florida Atlantic University Computer Science graduate with
            minors in Artificial Intelligence and Cybersecurity. I graduated
            magna cum laude in December 2026. My work spans AI assistants,
            backend APIs, machine learning applications, and full-stack systems.
          </p>
          <p>
            I earned an Associate in Arts from Eastern Florida State College in
            December 2023, graduating with honors and a 3.89 GPA. My professional
            experience at Contec Americas includes electronics assembly,
            hardware testing, troubleshooting, and quality-focused workflows.
          </p>
          <p>
            I&apos;m seeking full-time roles in software engineering, systems
            engineering, artificial intelligence and machine learning, or
            cybersecurity. I value useful, maintainable systems with clear
            boundaries and verifiable behavior.
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl">
          <h3 className="text-2xl font-bold">Education & Focus</h3>
          <ul className="mt-6 space-y-4 text-slate-300">
            <li>Florida Atlantic University — B.A. Computer Science, magna cum laude (December 2026)</li>
            <li>Minors in Artificial Intelligence and Cybersecurity</li>
            <li>Eastern Florida State College — A.A., Honors Graduate (December 2023)</li>
            <li>Software and Systems Engineering</li>
            <li>Artificial Intelligence and Machine Learning</li>
            <li>Cybersecurity</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
