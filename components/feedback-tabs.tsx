"use client";

import { useState } from "react";
import { FeedbackCard } from "@/components/feedback-card";
import { feedback, improveSuggestions, strengths } from "@/lib/data";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "errors", label: "Errors", count: 3, items: feedback, tone: "danger" as const },
  { id: "improve", label: "Improve", count: 12, items: improveSuggestions, tone: "info" as const },
  { id: "good", label: "Good", count: 8, items: strengths, tone: "positive" as const },
];

export function FeedbackTabs() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div>
      <div className="flex gap-7 border-b border-ink/10" role="tablist" aria-label="Resume feedback">
        {tabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(tab.id)}
              className={cn(
                "relative -mb-px pb-3 text-sm font-semibold transition",
                selected ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {tab.label}{" "}
              <span className={cn(selected ? "text-teal" : "text-muted/70")}>({tab.count})</span>
              {selected ? <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-teal" /> : null}
            </button>
          );
        })}
      </div>

      <div key={active} className="mt-6 grid animate-fade-up gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {current.items.map((item) => (
          <FeedbackCard key={item.id} item={item} tone={current.tone} />
        ))}
      </div>
    </div>
  );
}
