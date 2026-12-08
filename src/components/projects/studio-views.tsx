import { Check, FileText, FolderOpen, MessageSquareText, Sparkles } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import type { DemoProject, Requirement } from "@/lib/demo-project";
import { cn } from "@/lib/utils";

export type StudioView = "overview" | "requirements" | "workspace" | "feedback" | "milestones";

function RequirementList({
  requirements,
  onToggle,
}: {
  requirements: Requirement[];
  onToggle: (id: string) => void;
}) {
  const sections = [...new Set(requirements.map((r) => r.section))];
  return (
    <div className="space-y-5">
      {sections.map((section) => (
        <div key={section}>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">{section}</h3>
          <ul className="mt-2 divide-y divide-line rounded-lg border border-line">
            {requirements
              .filter((r) => r.section === section)
              .map((r) => (
                <li key={r.id}>
                  <label className="flex cursor-pointer items-start gap-3 px-4 py-3 hover:bg-canvas">
                    <input type="checkbox" checked={r.done} onChange={() => onToggle(r.id)} className="peer sr-only" />
                    <span
                      className={cn(
                        "mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded border peer-focus-visible:ring-2 peer-focus-visible:ring-teal",
                        r.done ? "border-success bg-success text-white" : "border-muted/40 bg-surface",
                      )}
                      aria-hidden
                    >
                      {r.done && <Check className="size-3" strokeWidth={3} />}
                    </span>
                    <span className={cn("text-sm", r.done ? "text-muted line-through" : "text-ink")}>{r.text}</span>
                  </label>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function StudioViews({
  view,
  project,
  requirements,
  onToggle,
  formatDate,
}: {
  view: StudioView;
  project: DemoProject;
  requirements: Requirement[];
  onToggle: (id: string) => void;
  formatDate: (iso: string) => string;
}) {
  switch (view) {
    case "overview": {
      const next = requirements.find((r) => !r.done);
      return (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold">Project summary</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.summary}</p>
          </div>
          {next && (
            <div className="rounded-xl border border-teal/20 bg-teal-soft p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal">
                <Sparkles className="size-3.5" aria-hidden /> Suggested next step
              </p>
              <p className="mt-1 text-sm font-medium text-navy">{next.text}</p>
              <p className="mt-0.5 text-xs text-muted">
                Personalized recommendations arrive when the AI is connected.
              </p>
            </div>
          )}
          <div>
            <h2 className="mb-3 text-lg font-semibold">Key requirements</h2>
            <RequirementList requirements={requirements} onToggle={onToggle} />
          </div>
        </div>
      );
    }
    case "requirements":
      return (
        <div>
          <h2 className="text-lg font-semibold">Requirements</h2>
          <p className="mb-5 mt-1 text-sm text-muted">Grouped by rubric section. Check items off as you finish them.</p>
          <RequirementList requirements={requirements} onToggle={onToggle} />
        </div>
      );
    case "workspace":
      return (
        <EmptyState
          icon={FolderOpen}
          title="Your workspace is empty"
          description="Add notes, research links, drafts, and files here so everything for this project stays together."
        />
      );
    case "feedback":
      return (
        <EmptyState
          icon={MessageSquareText}
          title="No feedback yet"
          description="Submit a draft to get feedback tied to your rubric: strengths, gaps, and specific suggestions."
        />
      );
    case "milestones":
      return (
        <div>
          <h2 className="mb-4 text-lg font-semibold">Milestones</h2>
          <ol className="space-y-3">
            {project.milestones.map((m) => (
              <li key={m.title} className="flex items-center gap-3 rounded-lg border border-line px-4 py-3">
                <FileText className={cn("size-4", m.done ? "text-success" : "text-muted")} aria-hidden />
                <span className={cn("flex-1 text-sm", m.done && "text-muted line-through")}>{m.title}</span>
                <span className="text-xs text-muted tabular-nums">{formatDate(m.date)}</span>
              </li>
            ))}
          </ol>
        </div>
      );
  }
}
