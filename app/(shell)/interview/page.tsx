import type { ReactNode } from "react";
import { Activity, Pin, TrendingUp, TriangleExclamationPoint } from "lucide-react";
import { PageHeader } from "@/components/topbar";
import { ProgressBar } from "@/components/ui/progress-bar";
import { InterviewChat } from "@/components/interview-chat";

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-dk">
      <span className="h-1.5 w-1.5 rounded-full bg-teal" />
      AI Analyst Live
    </span>
  );
}

function MetricCard({
  label,
  icon,
  value,
  barValue,
  note,
}: {
  label: string;
  icon: ReactNode;
  value: string;
  barValue: number;
  note: string;
}) {
  return (
    <div className="surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
        {icon}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="font-display text-xl font-bold text-ink">{value}</span>
        <ProgressBar value={barValue} height={8} className="flex-1" />
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted">{note}</p>
    </div>
  );
}

export default function InterviewPage() {
  return (
    <>
      <PageHeader title="Interview Practice" badge={<LiveBadge />} />

      <div className="flex min-h-0 flex-1 flex-col px-6 pb-6 pt-6 sm:px-8">
        <InterviewChat />

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            label="Confidence"
            icon={<TrendingUp className="h-4 w-4 text-teal" strokeWidth={2.1} />}
            value="High"
            barValue={88}
            note="Consistent tone and steady pacing detected."
          />
          <MetricCard
            label="Clarity"
            icon={<Activity className="h-4 w-4 text-teal" strokeWidth={2.1} />}
            value="8/10"
            barValue={80}
            note="Logical flow is excellent. Minor jargon risk."
          />

          <div className="surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Evidence</p>
              <TriangleExclamationPoint className="h-4 w-4 text-danger" strokeWidth={2.1} />
            </div>
            <p className="mt-3 text-lg font-semibold text-danger">Lacking Soft Skills</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Add an example of how you communicated this change to the team.
            </p>
          </div>

          <div className="rounded-card bg-navy p-5 text-white shadow-card">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">Pro Tip</p>
              <Pin className="h-4 w-4 text-amber-400" strokeWidth={2.1} />
            </div>
            <p className="mt-3 text-sm italic leading-relaxed text-white/80">
              &ldquo;Use the STAR method specifically for the &lsquo;Result&rsquo; phase. Mention the 90%
              performance boost again at the end.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
