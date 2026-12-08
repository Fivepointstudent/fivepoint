import { cn } from "@/lib/utils";

export type Tone = "neutral" | "info" | "success" | "warning" | "error";

const tones: Record<Tone, string> = {
  neutral: "bg-canvas text-muted border-line",
  info: "bg-teal-soft text-teal border-teal/20",
  success: "bg-success-soft text-success border-success/20",
  warning: "bg-warning-soft text-warning border-warning/20",
  error: "bg-error-soft text-error border-error/20",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Project / requirement statuses from the PRD, with consistent colors. */
export type ProjectStatus = "not_started" | "in_progress" | "needs_attention" | "ready_for_review";

const statusMeta: Record<ProjectStatus, { label: string; tone: Tone }> = {
  not_started: { label: "Not started", tone: "neutral" },
  in_progress: { label: "In progress", tone: "info" },
  needs_attention: { label: "Needs attention", tone: "warning" },
  ready_for_review: { label: "Ready for review", tone: "success" },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { label, tone } = statusMeta[status];
  return <Badge tone={tone}>{label}</Badge>;
}
