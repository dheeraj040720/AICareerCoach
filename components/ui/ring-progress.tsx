"use client";

import { useEffect, useState, type ReactNode } from "react";

type RingProgressProps = {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  trackWidth?: number;
  children?: ReactNode;
  className?: string;
};

export function RingProgress({
  value,
  size = 168,
  stroke = 14,
  color = "#157C7C",
  track = "#E3E6FA",
  children,
  className,
}: RingProgressProps) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(value));
    return () => cancelAnimationFrame(id);
  }, [value]);

  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (shown / 100) * circumference;

  return (
    <div
      className={className}
      style={{ width: size, height: size, position: "relative", display: "grid", placeItems: "center" }}
    >
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1000ms cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{children}</div>
    </div>
  );
}
