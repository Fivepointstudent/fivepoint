import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Reset password" };

export default function ResetPasswordPage() {
  return (
    <AuthCard
      title="Reset your password"
      description="Enter your email and we'll send you a link to set a new password."
      footer={
        <Link href="/login" className="font-medium text-teal hover:underline">
          Back to sign in
        </Link>
      }
    >
      <AuthForm mode="reset" />
    </AuthCard>
  );
}
