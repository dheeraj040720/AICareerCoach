import { FileText, MessagesSquare } from "lucide-react";
import { PageHeader } from "@/components/topbar";
import { RingProgress } from "@/components/ui/ring-progress";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { dashboardStats, user } from "@/lib/data";

function ProgressRow({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-lg font-medium text-ink">{label}</p>
        <p className="text-sm font-semibold text-teal">{value}% Complete</p>
      </div>
      <ProgressBar value={value} className="mt-3" height={12} />
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink/5 bg-tile/70 px-4 py-3">
      <p className="text-xs leading-snug text-muted">{label}</p>
      <p className="display mt-1 text-2xl text-ink">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title={`Hi ${user.firstName}`}
        subtitle="Your dashboard focuses on the next best step first"
      />

      <div className="mt-6 grid flex-1 gap-6 px-6 pb-10 sm:px-8 lg:grid-cols-2">
        <section className="surface flex flex-col p-7">
          <h2 className="display text-xl text-ink">Placement Readiness</h2>
          <div className="flex flex-1 items-center justify-center py-8">
            <RingProgress value={dashboardStats.readiness} size={210} stroke={24} color="#2E9E5B">
              <span className="display text-4xl text-ink">{dashboardStats.readiness}%</span>
            </RingProgress>
          </div>
          <div className="grid grid-cols-2 divide-x divide-ink/10 border-t border-ink/10 pt-5 text-center">
            <div className="px-4">
              <p className="text-sm text-muted">Industry Benchmark</p>
              <p className="display mt-1 text-2xl text-ink">{dashboardStats.industryBenchmark}%</p>
            </div>
            <div className="px-4">
              <p className="text-sm text-muted">Goal</p>
              <p className="display mt-1 text-2xl text-ink">{dashboardStats.goal}%</p>
            </div>
          </div>
        </section>

        <section className="surface flex flex-col p-7">
          <div className="flex items-start justify-between gap-4">
            <h2 className="display text-xl text-ink">Weekly Progress</h2>
            <Badge tone="mint">On track</Badge>
          </div>

          <div className="mt-7 space-y-6">
            <ProgressRow label="Resume Optimization" value={80} />
            <ProgressRow label="Interview Practice" value={dashboardStats.interviewPractice} />
          </div>

          <div className="mt-auto grid grid-cols-2 gap-3 pt-8 lg:grid-cols-4">
            {dashboardStats.counters.map((c) => (
              <StatTile key={c.label} label={c.label} value={c.value} />
            ))}
          </div>
        </section>

        <section className="surface flex flex-col p-7">
          <h2 className="display text-xl text-ink">Next Best Actions</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
            Based on your current score of {dashboardStats.readiness}%, your AI mentor suggests focusing on the
            two critical areas to reach your goal of {dashboardStats.goal}% readiness.
          </p>
          <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row sm:flex-wrap">
            <Button
              href="/resume"
              variant="outline"
              className="uppercase tracking-wide"
            >
              <FileText className="h-4 w-4" strokeWidth={1.9} />
              Improve Resume Summary
            </Button>
            <Button
              href="/interview"
              variant="navy"
              className="uppercase tracking-wide"
            >
              <MessagesSquare className="h-4 w-4" strokeWidth={1.9} />
              Practice Behavioral Interview
            </Button>
          </div>
        </section>

        <section className="flex flex-col rounded-card bg-navy p-7 text-white shadow-card">
          <h2 className="display text-xl">Mentor AI Pick</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            This course is currently 40% off and addresses your top skill gap.
          </p>

          <div className="mt-6 rounded-xl border border-white/15 bg-white/10 p-4">
            <p className="font-semibold">Advanced System Design</p>
            <p className="mt-1 text-xs text-white/60">By Jennifer Croft • 12 Modules</p>
          </div>

          <div className="mt-auto pt-7">
            <Button variant="light" full className="font-semibold">
              Enroll Now
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
