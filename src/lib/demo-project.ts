import type { ProjectStatus } from "@/components/ui/badge";

/**
 * Sample data for previewing the Project Studio UI in Stage 1.
 * Replaced by real Supabase data in Stage 3.
 */
export type Requirement = {
  id: string;
  section: string;
  text: string;
  done: boolean;
};

export type DemoProject = {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  status: ProjectStatus;
  summary: string;
  requirements: Requirement[];
  milestones: { title: string; date: string; done: boolean }[];
};

export const DEMO_PROJECT: DemoProject = {
  id: "demo",
  title: "Academic Paper",
  course: "AP Research",
  dueDate: "2027-04-30",
  status: "in_progress",
  summary:
    "Write a 4,000–5,000 word academic paper that answers your research question using an appropriate method, then present and defend it.",
  requirements: [
    { id: "r1", section: "Inquiry", text: "Research question approved by teacher", done: true },
    { id: "r2", section: "Inquiry", text: "Literature review that identifies a gap", done: true },
    { id: "r3", section: "Method", text: "Methods section explains and justifies your approach", done: false },
    { id: "r4", section: "Analysis", text: "Data analysis with at least one visual", done: false },
    { id: "r5", section: "Argument", text: "Conclusion connects findings to the gap", done: false },
    { id: "r6", section: "Presentation", text: "Consistent citation style (e.g. APA)", done: false },
  ],
  milestones: [
    { title: "Proposal approved", date: "2026-10-15", done: true },
    { title: "Literature review draft", date: "2026-12-01", done: true },
    { title: "Data collection complete", date: "2027-02-14", done: false },
    { title: "Full draft", date: "2027-03-31", done: false },
  ],
};
