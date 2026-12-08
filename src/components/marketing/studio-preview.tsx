import { Check, Circle, Sparkles } from "lucide-react";

/**
 * Static, decorative mockup of the Project Studio for the landing page.
 * Built in HTML (not a screenshot) so it stays crisp and matches the real UI.
 */
export function StudioPreview() {
  const items = [
    { label: "Research question approved by teacher", done: true },
    { label: "Annotated bibliography — 8 credible sources", done: true },
    { label: "Methods section draft", done: false },
    { label: "Data analysis with at least one visual", done: false },
  ];

  return (
    <div
      aria-hidden
      className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_1px_2px_rgba(20,36,58,0.04),0_12px_32px_-12px_rgba(20,36,58,0.18)]"
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-4 py-3">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </div>
      <div className="p-5">
        <p className="text-xs font-medium text-muted">AP Research · Due Apr 30</p>
        <p className="mt-1 font-semibold text-navy">Academic Paper</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-1.5 flex-1 rounded-full bg-line">
            <div className="h-full w-1/2 rounded-full bg-accent" />
          </div>
          <span className="text-xs text-muted">50%</span>
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted">Requirements</p>
        <ul className="mt-2 space-y-2">
          {items.map((i) => (
            <li key={i.label} className="flex items-start gap-2 text-sm">
              {i.done ? (
                <Check className="mt-0.5 size-4 shrink-0 text-success" />
              ) : (
                <Circle className="mt-0.5 size-4 shrink-0 text-line" />
              )}
              <span className={i.done ? "text-muted line-through" : "text-ink"}>{i.label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-xl border border-teal/20 bg-teal-soft p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-teal">
            <Sparkles className="size-3.5" /> What should I do next?
          </p>
          <p className="mt-1 text-sm text-navy">
            Draft your methods section. It&apos;s worth the most points you haven&apos;t started,
            and your analysis depends on it.
          </p>
        </div>
      </div>
    </div>
  );
}
