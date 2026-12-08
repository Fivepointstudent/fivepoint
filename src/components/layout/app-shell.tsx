"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleHelp, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";

/**
 * Authenticated layout: fixed left sidebar on desktop (≥1024px),
 * slide-in drawer on tablet and mobile.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close the drawer on Escape (links close it via onNavigate).
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <div className="min-h-screen bg-canvas">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col bg-navy px-3 py-5 lg:flex">
        <div className="mb-6 px-2">
          <Logo href="/dashboard" inverted />
        </div>
        <SidebarNav />
      </aside>

      {/* Mobile / tablet drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="absolute inset-0 bg-navy/40" onClick={() => setDrawerOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col bg-navy px-3 py-5">
            <div className="mb-6 flex items-center justify-between px-2">
              <Logo href="/dashboard" inverted />
              <button
                type="button"
                className="rounded-lg p-1.5 text-white/70 hover:text-white"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation"
              >
                <X className="size-5" />
              </button>
            </div>
            <SidebarNav onNavigate={() => setDrawerOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur sm:px-6">
          <button
            type="button"
            className="-ml-1.5 rounded-lg p-1.5 text-navy lg:hidden"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="size-5" />
          </button>
          <div className="lg:hidden">
            <Logo href="/dashboard" />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/#faq"
              className="rounded-lg p-2 text-muted hover:bg-canvas hover:text-navy"
              aria-label="Help"
            >
              <CircleHelp className="size-5" />
            </Link>
            <Link
              href="/settings"
              className="ml-1 flex size-8 items-center justify-center rounded-full bg-teal-soft text-xs font-semibold text-teal"
              aria-label="Account settings"
            >
              ST
            </Link>
          </div>
        </header>

        <main id="main" className="mx-auto w-full max-w-[1320px] px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
