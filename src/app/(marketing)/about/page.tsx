import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/marketing/section";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="About FivePoint"
        title="Making quality AP academic support accessible to every student, completely free."
      />
      <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-muted">
        <p>
          AP projects — research papers, portfolios, presentations, and performance tasks — are
          some of the most meaningful work students do in high school. They&apos;re also where
          students most often get stuck: rubrics are dense, work is spread across apps, and it&apos;s
          hard to know what to do next.
        </p>
        <p>
          FivePoint gives every AP student a clear, organized way to understand an assignment,
          plan it, and improve their own work. We guide; students stay the authors.
        </p>
      </div>
    </Section>
  );
}
