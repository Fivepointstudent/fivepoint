import type { Metadata } from "next";
import Link from "next/link";
import { FolderKanban, Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Project Studio" };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Project Studio"
        description="Turn any AP assignment into a clear, manageable plan."
        action={
          <ButtonLink href="/projects/new">
            <Plus className="size-4" aria-hidden /> New project
          </ButtonLink>
        }
      />
      <Card>
        <EmptyState
          icon={FolderKanban}
          title="Start your first project"
          description="Add your assignment instructions or rubric. You'll get a checklist, a workspace, and a next step."
          action={<ButtonLink href="/projects/new">Create a project</ButtonLink>}
        />
      </Card>
      <p className="mt-4 text-center text-sm text-muted">
        Want to see what a project looks like?{" "}
        <Link href="/projects/demo" className="font-medium text-teal hover:underline">
          Open the sample project
        </Link>
      </p>
    </>
  );
}
