import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  FolderOpen,
  GraduationCap,
  ListChecks,
  MessageSquareText,
  Target,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/marketing/section";
import { StudioPreview } from "@/components/marketing/studio-preview";

const problems = [
  {
    problem: "The rubric is confusing.",
    solution: "The Rubric Decoder explains every criterion in plain language and lists what you actually need to turn in.",
    icon: FileText,
  },
  {
    problem: "Your work is scattered everywhere.",
    solution: "Notes, sources, drafts, and files live in one project workspace you can come back to anytime.",
    icon: FolderOpen,
  },
  {
    problem: "You don't know where to start.",
    solution: "FivePoint recommends your next step based on your requirements, progress, and due date.",
    icon: Target,
  },
];

const studioSteps = [
  { title: "Upload your rubric", body: "Paste the instructions or upload the file your teacher gave you." },
  { title: "Decode the requirements", body: "See each criterion explained, then confirm or edit the checklist." },
  { title: "Build in one workspace", body: "Keep research, notes, and drafts organized by project." },
  { title: "Get rubric-based feedback", body: "Learn what's strong and what's missing — you stay the author." },
  { title: "Know what's next", body: "Get a clear next step, or use Rescue Mode if you're behind." },
];

const capabilities = [
  { title: "AI Academic Assistant", body: "Course-aware help that explains concepts step by step.", icon: MessageSquareText },
  { title: "AP Course Hub", body: "Units and topics for every AP course, organized clearly.", icon: BookOpen },
  { title: "Exam Prep", body: "Practice questions with explanations for every answer.", icon: GraduationCap },
  { title: "Planner", body: "Deadlines, milestones, and exam dates in one place.", icon: CalendarDays },
];

const howItWorks = [
  { title: "Create a free account", body: "Sign up with your email in under a minute." },
  { title: "Add your AP courses", body: "Tell us what you're taking so help fits your class." },
  { title: "Start a project", body: "Add your assignment and get an organized plan." },
  { title: "Make steady progress", body: "Check off requirements and get feedback as you go." },
];

const faqs = [
  {
    q: "Who is FivePoint for?",
    a: "High-school students taking one or more AP courses — especially students working on AP projects, research papers, portfolios, presentations, and performance tasks.",
  },
  {
    q: "Is it really free?",
    a: "Yes. FivePoint is free for students. There are no paid tiers, trials, or locked features.",
  },
  {
    q: "Which AP courses are supported?",
    a: "You can create a project for any AP course. Project types include research papers, presentations, portfolios, and performance tasks — the workflow adapts to your assignment.",
  },
  {
    q: "Will FivePoint do my project for me?",
    a: "No. FivePoint helps you understand the assignment, plan your work, and improve your own drafts. Feedback explains what to work on; it doesn't rewrite your assignment.",
  },
  {
    q: "Can I trust the AI?",
    a: "AI can make mistakes. FivePoint shows the original rubric next to its interpretation, flags uncertainty, and asks you to confirm requirements. Always follow your teacher's instructions.",
  },
  {
    q: "What happens to the files I upload?",
    a: "Your files are stored privately and are only visible to you. See our privacy policy for details on how data is stored and how to delete it.",
  },
];

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" /> Free for every AP student
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Finish your AP projects with a clear plan.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              FivePoint turns confusing rubrics into checklists, keeps your work in one place, and
              tells you what to do next — so you can focus on doing great work.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/signup" size="lg">
                Get started — free
              </ButtonLink>
              <ButtonLink href="#how-it-works" size="lg" variant="secondary">
                See how it works
              </ButtonLink>
            </div>
          </div>
          <StudioPreview />
        </div>
      </Section>

      {/* Problem → solution */}
      <Section className="border-y border-line bg-canvas">
        <SectionHeading
          eyebrow="Why FivePoint"
          title="AP projects are hard to start. They shouldn't be hard to finish."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {problems.map(({ problem, solution, icon: Icon }) => (
            <div key={problem} className="rounded-[var(--radius-card)] border border-line bg-surface p-6">
              <Icon className="size-5 text-teal" aria-hidden />
              <h3 className="mt-4 text-base font-semibold">{problem}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{solution}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Flagship: Project Studio */}
      <Section id="features">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              eyebrow="AP Project Studio"
              title="Your whole project, organized from rubric to final review."
              description="Built for research papers, portfolios, presentations, and performance tasks across AP subjects. The workflow adapts to your actual assignment."
            />
            <ButtonLink href="/signup" className="mt-8">
              Start a project
            </ButtonLink>
          </div>
          <ol className="space-y-3">
            {studioSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-[var(--radius-card)] border border-line p-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.body}</p>
                </div>
              </li>
            ))}
            <li className="flex gap-4 rounded-[var(--radius-card)] border border-accent/30 bg-accent-soft p-5">
              <ListChecks className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <p className="text-sm text-navy">
                <span className="font-semibold">Project Rescue Mode:</span> behind or stuck? Get a
                realistic, prioritized plan for the time you have left.
              </p>
            </li>
          </ol>
        </div>
      </Section>

      {/* Other capabilities */}
      <Section className="border-t border-line bg-canvas">
        <SectionHeading eyebrow="Also included" title="Support for the rest of your AP year." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ title, body, icon: Icon }) => (
            <div key={title} className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
              <Icon className="size-5 text-teal" aria-hidden />
              <h3 className="mt-3 text-[15px] font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section id="how-it-works">
        <SectionHeading center eyebrow="How it works" title="From sign-up to progress in four steps." />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((s, i) => (
            <li key={s.title} className="text-center">
              <span className="mx-auto flex size-10 items-center justify-center rounded-full border border-line text-sm font-semibold text-teal">
                {i + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Free statement */}
      <Section className="pt-0 sm:pt-0">
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-navy px-6 py-12 text-center sm:px-12">
          <ClipboardList className="size-6 text-accent" aria-hidden />
          <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Free for students. No paid tiers, no trials, no locked features.
          </h2>
          <p className="max-w-xl text-white/75">
            Our mission is to make quality AP academic support accessible to every student.
          </p>
          <ButtonLink href="/signup" size="lg" variant="secondary" className="border-white">
            Create your free account
          </ButtonLink>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" className="border-t border-line bg-canvas">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow="FAQ" title="Questions students ask." />
          <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-surface">
            {faqs.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-navy">
                  {f.q}
                  <CheckCircle2 className="size-4 shrink-0 text-line transition-colors group-open:text-accent" aria-hidden />
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
