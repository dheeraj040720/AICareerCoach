"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type AvatarProps = {
  src?: string;
  name?: string;
  size?: number;
  className?: string;
};

export function Avatar({ src, name = "User", size = 36, className }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (!src || failed) {
    return (
      <span
        className={cn("grid shrink-0 place-items-center rounded-full bg-navy font-semibold text-white", className)}
        style={{ width: size, height: size, fontSize: size * 0.38 }}
      >
        {initials}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={cn("shrink-0 rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}
