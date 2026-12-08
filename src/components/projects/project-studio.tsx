"use client";

import { useState } from "react";
import { CalendarDays, FileText, FolderOpen, LayoutGrid, ListChecks, MessageSquareText, Pencil } from "lucide-react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { AIPanel } from "@/components/projects/ai-panel";
import { StudioViews, type StudioView } from "@/components/projects/studio-views";
import type { DemoProject } from "@/lib/demo-project";
import { cn } from "@/lib/utils";

const VIEWS: { id: StudioView; label: string; icon: typeof LayoutGrid }[] = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "requirements", label: "Requirements", icon: ListChecks },
  { id: "workspace", label: "Workspace", icon: FolderOpen },
  { id: "feedback", label: "Feedback", icon: MessageSquareText },
  { id: "milestones", label: "Milestones", icon: CalendarDays },
];

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export function ProjectStudio({ project }: { project: DemoProject }) {
  const [view, setView] = useState<StudioView>("overview");
  const [requirements, setRequirements] = useState(project.requirements);

  const done = requirements.filter((r) => r.done).length;
  const progress = (done / requirements.length) * 100;

  const toggle = (id: string) =>
    setRequirements((rs) => rs.map((r) => (r.id === id ? { ...r, done: !r.done } : r)));

  return (
    <div>
      {project.id === "demo" && (
        <p className="mb-4 rounded-lg border border-line bg-surface px-3 py-2 text-xs text-muted">
          <span className="font-semibold text-navy">Sample project.</span> This preview uses example
          data. Changes aren&apos;t saved.
        </p>
      )}

      {/* Project header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <p className="text-sm text-muted">
            {project.course} · Due {formatDate(project.dueDate)}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{project.title}</h1>
            <StatusBadge status={project.status} />
          </div>
          <div className="mt-3 max-w-md">
            <ProgressBar value={progress} label="Requirements complete" />
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Pencil className="size-4" aria-hidden /> Edit details
          </Button>
          <Button size="sm">
            <FileText className="size-4" aria-hidden /> Request feedback
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[180px_minmax(0,1fr)] xl:grid-cols-[180px_minmax(0,1fr)_300px]">
        {/* Left project navigation (horizontal tabs on small screens) */}
        <nav aria-label="Project sections" className="min-w-0">
          <ul className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {VIEWS.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => setView(id)}
                  aria-current={view === id ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium",
                    view === id ? "bg-surface text-navy shadow-sm ring-1 ring-line" : "text-muted hover:text-navy",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Main canvas */}
        <Card className="min-w-0 p-5 sm:p-6">
          <StudioViews
            view={view}
            project={project}
            requirements={requirements}
            onToggle={toggle}
            formatDate={formatDate}
          />
        </Card>

        {/* AI support panel */}
        <div className="lg:col-span-2 xl:col-span-1">
          <AIPanel />
        </div>
      </div>
    </div>
  );
}
