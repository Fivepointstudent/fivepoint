import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectStudio } from "@/components/projects/project-studio";
import { DEMO_PROJECT } from "@/lib/demo-project";

export const metadata: Metadata = { title: "Project Studio" };

export default function ProjectPage({ params }: PageProps<"/projects/[projectId]">) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading project…</p>}>
      <Project params={params} />
    </Suspense>
  );
}

async function Project({ params }: Pick<PageProps<"/projects/[projectId]">, "params">) {
  const { projectId } = await params;
  // Stage 1: only the sample project exists. Stage 3 loads the project from Supabase.
  if (projectId !== DEMO_PROJECT.id) notFound();
  return <ProjectStudio project={DEMO_PROJECT} />;
}
