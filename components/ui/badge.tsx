import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "mint" | "danger" | "navy" | "brand" | "ghost" | "outline";

const tones: Record<Tone, string> = {
  mint: "bg-mint-soft text-teal-dk",
  danger: "bg-danger-soft text-danger",
  navy: "bg-navy text-white",
  brand: "bg-brand/15 text-brand",
  ghost: "bg-tile text-ink",
  outline: "border border-teal/40 bg-white text-teal",
};

export function Badge({
  children,
  tone = "mint",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
