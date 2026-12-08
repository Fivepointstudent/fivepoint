import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/marketing/section";

export const metadata: Metadata = { title: "Privacy policy" };

// Placeholder — final text must be written/reviewed before public launch.
export default function Page() {
  return (
    <Section>
      <SectionHeading title="Privacy policy" description="This page is being finalized and will be published before FivePoint launches." />
    </Section>
  );
}
