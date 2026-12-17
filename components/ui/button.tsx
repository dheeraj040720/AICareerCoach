import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "navy" | "indigo" | "outline" | "light" | "subtle" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  navy: "bg-navy text-white hover:bg-navy-deep",
  indigo: "bg-indigo text-white hover:brightness-110",
  outline: "border border-teal/45 bg-white text-teal hover:bg-teal/5",
  light: "border border-ink/10 bg-white text-ink hover:bg-canvas",
  subtle: "bg-tile text-ink hover:bg-tile/70",
  ghost: "text-muted hover:bg-tile hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-[13px] rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-5 py-3 text-base rounded-xl",
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  full?: boolean;
};

export function Button({
  children,
  href,
  variant = "navy",
  size = "md",
  className,
  type = "button",
  onClick,
  disabled,
  full,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    full && "w-full",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
