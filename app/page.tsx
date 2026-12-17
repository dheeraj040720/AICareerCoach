"use client";

import { useState } from "react";
import { Briefcase, FileText, GraduationCap, MessagesSquare, TrendingUp } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "GET A JOB",
    body: "Launch your search with optimized strategies and targeted placement tools.",
    Icon: Briefcase,
    iconWrap: "bg-mint text-teal-dk",
  },
  {
    title: "IMPROVE RESUME",
    body: "Get instant AI feedback and rewrite your experience to stand out from the crowd.",
    Icon: FileText,
    iconWrap: "bg-navy text-white",
  },
  {
    title: "PRACTICE INTERVIEW",
    body: "Sharpen your communication with realistic mock interviews and real-time coaching.",
    Icon: MessagesSquare,
    iconWrap: "bg-tile text-navy",
  },
] as const;

const levels = [
  { id: "beginner", label: "Beginner", Icon: GraduationCap },
  { id: "intermediate", label: "Intermediate", Icon: TrendingUp },
] as const;

export default function WelcomePage() {
  const [level, setLevel] = useState<(typeof levels)[number]["id"]>("beginner");

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto flex min-h-screen max-w-[1180px] flex-col px-6 py-8 sm:px-10">
        <div className="flex items-center gap-3">
          <LogoMark />
          <Wordmark />
        </div>

        <h1 className="display mx-auto mt-16 max-w-3xl text-center text-3xl text-ink sm:mt-20 sm:text-[40px]">
          Welcome to AI Career Coach
        </h1>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {features.map(({ title, body, Icon, iconWrap }) => (
            <article
              key={title}
              className="rounded-card border border-ink/10 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <span className={cn("grid h-11 w-11 place-items-center rounded-xl", iconWrap)}>
                <Icon className="h-5 w-5" strokeWidth={1.9} />
              </span>
              <h2 className="display mt-5 text-base text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 w-full max-w-3xl rounded-card border-2 border-ink bg-white px-8 py-9 text-center">
          <p className="text-lg font-medium text-ink sm:text-xl">
            What is your current experience level?
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {levels.map(({ id, label, Icon }) => {
              const active = level === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLevel(id)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition",
                    active
                      ? "border-teal bg-teal/5 text-teal"
                      : "border-ink/25 text-ink hover:border-ink/50",
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.9} />
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex justify-center">
            <Button href="/dashboard" variant="indigo" size="lg">
              Continue to Dashboard
            </Button>
          </div>
        </div>

        <p className="mt-auto pt-10 text-center text-xs text-muted">
          Your answers personalise the coaching you receive. You can change this later in Profile.
        </p>
      </div>
    </div>
  );
}
