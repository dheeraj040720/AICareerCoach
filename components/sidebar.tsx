"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleQuestionMark, LogOut, Plus } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/brand";
import { navItems } from "@/components/nav-items";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-ink/10 bg-canvas px-5 py-6 md:flex">
      <Link href="/dashboard" className="flex items-center gap-3">
        <LogoMark />
        <Wordmark />
      </Link>

      <nav className="mt-10 flex flex-col gap-1">
        {navItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active ? "bg-mint text-ink shadow-pill" : "text-ink/70 hover:bg-tile",
              )}
            >
              <Icon
                className={cn("h-[18px] w-[18px]", active ? "text-teal-dk" : "text-ink/55")}
                strokeWidth={1.9}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-1 pt-6">
        <Link
          href="/interview"
          className="mb-3 flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-deep"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} />
          Start Interview
        </Link>
        <div className="mb-2 h-px bg-ink/10" />
        <Link
          href="#"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink/70 transition hover:bg-tile"
        >
          <CircleQuestionMark className="h-[18px] w-[18px] text-ink/55" strokeWidth={1.9} />
          Help
        </Link>
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink/70 transition hover:bg-tile"
        >
          <LogOut className="h-[18px] w-[18px] text-ink/55" strokeWidth={1.9} />
          Logout
        </Link>
      </div>
    </aside>
  );
}
