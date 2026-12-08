import type { Metadata } from "next";
import { ArrowRight, BookOpen, CalendarClock, FolderKanban, Plus, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Dashboard" };

/**
 * Stage 1: layout and empty states. Stage 2–3 fill these from Supabase
 * (active projects, deadlines, courses, next action).
 */
export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Welcome back"
        description="Here's what you're working on and what's coming up."
        action={
          <ButtonLink href="/projects/new">
            <Plus className="size-4" aria-hidden /> Create project
          </ButtonLink>
        }
      />

      {/* Next best action */}
      <Card className="mb-6 border-teal/20 bg-teal-soft">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <Sparkles className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">Next best action</p>
              <p className="mt-1 font-medium text-navy">Create your first project</p>
              <p className="mt-0.5 text-sm text-muted">
                Add an AP assignment and FivePoint will turn its rubric into a clear checklist.
              </p>
            </div>
          </div>
          <ButtonLink href="/projects/new" variant="secondary" className="shrink-0">
            Start <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader title="Active projects" description="Your AP projects in progress." />
          <EmptyState
            icon={FolderKanban}
            title="No projects yet"
            description="Projects keep your rubric, checklist, research, and drafts together."
            action={<ButtonLink href="/projects/new" size="sm">Create a project</ButtonLink>}
          />
        </Card>

        <Card>
          <CardHeader title="Upcoming deadlines" description="Milestones and exams, by date." />
          <EmptyState
            icon={CalendarClock}
            title="Nothing scheduled"
            description="Add a due date to a project and it will show up here."
          />
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="My AP courses" />
        <EmptyState
          icon={BookOpen}
          title="Add your AP courses"
          description="Your courses help FivePoint tailor explanations and project guidance."
          action={<ButtonLink href="/settings" size="sm" variant="secondary">Add courses</ButtonLink>}
        />
      </Card>
    </>
  );
}
