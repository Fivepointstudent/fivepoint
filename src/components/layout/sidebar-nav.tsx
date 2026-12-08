"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Settings } from "lucide-react";
import { APP_NAV } from "@/components/layout/app-nav";
import { cn } from "@/lib/utils";

type Props = { onNavigate?: () => void };

/**
 * Nav list used by both the desktop sidebar and the mobile drawer.
 * The pathname is only known at request time on dynamic routes, so the
 * active highlight streams in; the fallback renders the same list without it.
 */
export function SidebarNav(props: Props) {
  return (
    <Suspense fallback={<NavList {...props} pathname="" />}>
      <ActiveNavList {...props} />
    </Suspense>
  );
}

function ActiveNavList(props: Props) {
  return <NavList {...props} pathname={usePathname()} />;
}

function NavList({ onNavigate, pathname }: Props & { pathname: string }) {
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (active: boolean) =>
    cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
      active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white",
    );

  return (
    <nav aria-label="App" className="flex flex-1 flex-col">
      <ul className="space-y-1">
        {APP_NAV.map((item) => {
          const Icon = item.icon;
          if (item.soon) {
            return (
              <li key={item.href}>
                <span className="flex cursor-default items-center gap-3 px-3 py-2 text-sm font-medium text-white/40">
                  <Icon className="size-[18px]" aria-hidden />
                  {item.label}
                  <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
                    Soon
                  </span>
                </span>
              </li>
            );
          }
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(linkClass(active), item.primary && !active && "text-white")}
                onClick={onNavigate}
              >
                <Icon className={cn("size-[18px]", item.primary && "text-accent")} aria-hidden />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto border-t border-white/10 pt-3">
        <Link
          href="/settings"
          aria-current={isActive("/settings") ? "page" : undefined}
          className={linkClass(isActive("/settings"))}
          onClick={onNavigate}
        >
          <Settings className="size-[18px]" aria-hidden />
          Settings
        </Link>
      </div>
    </nav>
  );
}
