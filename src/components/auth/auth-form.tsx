"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/form";

type Mode = "login" | "signup" | "reset";

const submitLabel: Record<Mode, string> = {
  login: "Sign in",
  signup: "Create account",
  reset: "Send reset link",
};

/**
 * Email/password form shared by sign in, sign up and password reset.
 * Stage 1: UI only. Stage 2 connects it to Supabase Auth.
 */
export function AuthForm({ mode }: { mode: Mode }) {
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("Accounts aren't open yet — sign-up is being connected. Check back soon.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
      <Field label="Email" htmlFor="email">
        <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
      </Field>

      {mode !== "reset" && (
        <Field
          label="Password"
          htmlFor="password"
          hint={mode === "signup" ? "At least 8 characters." : undefined}
        >
          <Input
            id="password"
            name="password"
            type="password"
            required
            minLength={mode === "signup" ? 8 : undefined}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
          />
        </Field>
      )}

      {mode === "login" && (
        <div className="text-right">
          <Link href="/reset-password" className="text-sm font-medium text-teal hover:underline">
            Forgot password?
          </Link>
        </div>
      )}

      <Button type="submit" className="w-full" size="lg">
        {submitLabel[mode]}
      </Button>

      <p role="status" aria-live="polite" className="text-sm">
        {notice && <span className="block rounded-lg bg-teal-soft px-3 py-2 text-teal">{notice}</span>}
      </p>
    </form>
  );
}
