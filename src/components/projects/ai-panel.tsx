import { Compass, FileSearch, LifeBuoy, MessageCircleQuestion, PenLine, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

const actions = [
  { label: "Explain the rubric", icon: FileSearch },
  { label: "Review my work", icon: PenLine },
  { label: "Ask about a requirement", icon: MessageCircleQuestion },
  { label: "What should I do next?", icon: Compass },
  { label: "Rescue mode", icon: LifeBuoy },
];

/** Contextual AI actions for the current project. Connected in Stages 4–5. */
export function AIPanel() {
  return (
    <Card className="p-4">
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        <Sparkles className="size-4 text-accent" aria-hidden /> Project help
      </h2>
      <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1">
        {actions.map(({ label, icon: Icon }) => (
          <li key={label}>
            <button
              type="button"
              disabled
              className="flex w-full items-center gap-2.5 rounded-lg border border-line px-3 py-2 text-left text-sm text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Icon className="size-4 text-teal" aria-hidden />
              {label}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">AI help is being connected and will be available soon.</p>
    </Card>
  );
}
