"use client";

import { useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, Textarea } from "@/components/ui/form";
import { AP_COURSES } from "@/lib/courses";
import { cn } from "@/lib/utils";

type Mode = "study" | "quick";

const suggestions = [
  "Explain this concept step by step",
  "Help me understand my rubric",
  "Give me a hint, not the answer",
  "Quiz me on this unit",
];

/**
 * Assistant UI shell: context selector, conversation area, and input.
 * Stage 4 connects it to /api/ai via the server-side AI layer.
 */
export function AssistantChat() {
  const [mode, setMode] = useState<Mode>("study");
  const [draft, setDraft] = useState("");

  return (
    <Card className="flex min-h-[calc(100vh-14rem)] flex-col">
      {/* Context selector */}
      <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center">
        <label htmlFor="ctx-course" className="sr-only">
          AP course
        </label>
        <Select id="ctx-course" defaultValue="" className="sm:max-w-64">
          <option value="">Any AP course</option>
          {AP_COURSES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <label htmlFor="ctx-project" className="sr-only">
          Project
        </label>
        <Select id="ctx-project" defaultValue="" className="sm:max-w-56">
          <option value="">No project</option>
        </Select>

        <div role="radiogroup" aria-label="Answer mode" className="flex rounded-lg border border-line p-0.5 sm:ml-auto">
          {(["study", "quick"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium",
                mode === m ? "bg-teal text-white" : "text-muted hover:text-navy",
              )}
            >
              {m === "study" ? "Study mode" : "Quick answer"}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation (empty state) */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-teal-soft text-teal">
          <Sparkles className="size-5" aria-hidden />
        </div>
        <h2 className="mt-4 text-lg font-semibold">What are you working on?</h2>
        <p className="mt-1 max-w-md text-sm text-muted">
          {mode === "study"
            ? "Study mode teaches step by step and checks your understanding."
            : "Quick answer gives short, direct clarifications."}
        </p>
        <div className="mt-6 flex max-w-lg flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setDraft(s)}
              className="rounded-full border border-line px-3 py-1.5 text-sm text-ink hover:border-teal hover:text-teal"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form
        className="border-t border-line p-4"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="flex items-end gap-2">
          <label htmlFor="message" className="sr-only">
            Message
          </label>
          <Textarea
            id="message"
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask a question about your AP course or project…"
            className="max-h-40 min-h-10 resize-none"
          />
          <Button type="submit" aria-label="Send" disabled className="size-10 shrink-0 px-0">
            <ArrowUp className="size-4" />
          </Button>
        </div>
        <p className="mt-2 text-xs text-muted">
          The assistant is being connected. AI can make mistakes — check important information
          with your teacher or course materials.
        </p>
      </form>
    </Card>
  );
}
