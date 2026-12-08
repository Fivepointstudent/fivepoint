import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold text-teal">404</p>
      <h1 className="mt-2 text-2xl font-semibold">We couldn&apos;t find that page</h1>
      <p className="mt-2 text-muted">The link may be broken or the page may have moved.</p>
      <ButtonLink href="/" className="mt-6">
        Go home
      </ButtonLink>
    </main>
  );
}
