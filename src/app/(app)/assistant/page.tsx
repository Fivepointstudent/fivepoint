import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { AssistantChat } from "@/components/assistant/assistant-chat";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "AI Assistant" };

export default function AssistantPage() {
  return (
    <>
      <PageHeader
        title="AI Academic Assistant"
        description="Course-aware help that explains, guides, and checks your understanding."
        action={
          <Button variant="secondary" disabled>
            <Plus className="size-4" aria-hidden /> New chat
          </Button>
        }
      />
      <AssistantChat />
    </>
  );
}
