import { AudioWaveform, ChevronRight, Link, TriangleExclamationPoint } from "lucide-react";
import type { FeedbackItem } from "@/lib/data";
import { cn } from "@/lib/utils";

type Tone = "danger" | "info" | "positive";

const iconMap = {
  alert: TriangleExclamationPoint,
  wave: AudioWaveform,
  link: Link,
} as const;

const tones: Record<Tone, { card: string; chip: string; label: string }> = {
  danger: {
    card: "border-danger/25 bg-danger-soft",
    chip: "bg-white/80 text-danger",
    label: "text-danger",
  },
  info: {
    card: "border-ink/10 bg-white",
    chip: "bg-indigo/10 text-indigo",
    label: "text-indigo",
  },
  positive: {
    card: "border-brand/20 bg-mint-soft/50",
    chip: "bg-white/80 text-teal-dk",
    label: "text-teal-dk",
  },
};

export function FeedbackCard({ item, tone }: { item: FeedbackItem; tone: Tone }) {
  const Icon = iconMap[item.icon];
  const styles = tones[tone];

  return (
    <article className={cn("flex flex-col rounded-2xl border p-5", styles.card)}>
      <div className="flex items-center justify-between">
        <span className={cn("grid h-8 w-8 place-items-center rounded-lg", styles.chip)}>
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
        <span className={cn("text-[11px] font-bold tracking-[0.14em]", styles.label)}>{item.severity}</span>
      </div>

      <h3 className="mt-4 text-[17px] font-semibold leading-snug text-ink">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>

      <button
        type="button"
        className="mt-5 inline-flex w-full items-center justify-center gap-1 rounded-lg border border-teal/45 bg-white px-4 py-2.5 text-sm font-semibold text-teal transition hover:bg-teal/5"
      >
        Improve Section
        <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
      </button>
    </article>
  );
}
