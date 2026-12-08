import Link from "next/link";
import { cn } from "@/lib/utils";

/** Simple wordmark. Replace the mark with the final logo when it exists. */
export function Logo({ href = "/", inverted = false }: { href?: string; inverted?: boolean }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2" aria-label="FivePoint home">
      <span
        className={cn(
          "flex size-8 items-center justify-center rounded-lg text-sm font-bold",
          inverted ? "bg-white text-navy" : "bg-navy text-white",
        )}
        aria-hidden
      >
        5
      </span>
      <span className={cn("text-lg font-semibold tracking-tight", inverted ? "text-white" : "text-navy")}>
        FivePoint
      </span>
    </Link>
  );
}
