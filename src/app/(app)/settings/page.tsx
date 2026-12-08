import type { Metadata } from "next";
import { BookOpen, LogOut, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/form";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="max-w-3xl">
      <PageHeader title="Settings" description="Manage your profile, courses, and privacy." />
      <div className="space-y-6">
        <Card>
          <CardHeader title="Profile" />
          <div className="space-y-4 p-5">
            <Field label="Display name" htmlFor="name">
              <Input id="name" placeholder="Your name" disabled />
            </Field>
            <Field label="Email" htmlFor="settings-email">
              <Input id="settings-email" type="email" placeholder="you@example.com" disabled />
            </Field>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="My AP courses"
            description="Used to tailor explanations and project guidance."
            action={<BookOpen className="size-5 text-muted" aria-hidden />}
          />
          <p className="p-5 text-sm text-muted">Course selection will be available once accounts are live.</p>
        </Card>

        <Card>
          <CardHeader title="Privacy & data" action={<ShieldCheck className="size-5 text-muted" aria-hidden />} />
          <p className="p-5 text-sm leading-relaxed text-muted">
            Your projects and uploaded files are private to your account. You&apos;ll be able to
            export or delete your data here.
          </p>
        </Card>

        <div className="flex items-center gap-2">
          <Button variant="secondary" disabled>
            <LogOut className="size-4" aria-hidden /> Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
