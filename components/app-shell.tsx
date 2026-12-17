"use client";

import type { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar />
      <main className="flex min-h-screen min-w-0 flex-1 flex-col pb-20 md:pb-0">{children}</main>
      <MobileNav />
    </div>
  );
}
