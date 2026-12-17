"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type ProgressBarProps = {
  value: number;
  className?: string;
  barClassName?: string;
  height?: number;
  delay?: number;
};

export function ProgressBar({ value, className, barClassName, height = 10, delay = 0 }: ProgressBarProps) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setShown(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return (
    <div
      className={cn("w-full overflow-hidden rounded-full bg-tile", className)}
      style={{ height }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full rounded-full bg-teal", barClassName)}
        style={{ width: `${shown}%`, transition: "width 1000ms cubic-bezier(0.22,1,0.36,1)" }}
      />
    </div>
  );
}
