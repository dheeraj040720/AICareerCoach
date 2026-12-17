import {
  ArrowRight,
  CalendarClock,
  ChartLine,
  ChevronDown,
  CircleCheck,
  Clock,
  Flame,
  Folder,
  Lock,
  MessagesSquare,
  TrendingUp,
  Trophy,
  Upload,
  Zap,
} from "lucide-react";
import { Avatar } from "@/components/avatar";
import { Button } from "@/components/ui/button";
import { RingProgress } from "@/components/ui/ring-progress";
import { ProgressBar } from "@/components/ui/progress-bar";
import { ScoreHistoryChart } from "@/components/score-history-chart";
import { achievements, interviewPerformance, user } from "@/lib/data";
import { cn } from "@/lib/utils";

const achievementIcon = {
  resume: Upload,
  streak: Flame,
  mock: Lock,
} as const;

export default function ProfilePage() {
  return (
    <>
      <div className="flex-1 px-6 pb-10 pt-6 sm:px-8 sm:pt-7">
        <section className="surface flex flex-col items-start gap-6 p-7 sm:flex-row sm:items-center">
          <div className="relative shrink-0">
            <Avatar src={user.avatar} name={user.name} size={96} className="shadow-card ring-4 ring-white" />
            <span className="absolute -bottom-1 right-1 grid h-7 w-7 place-items-center rounded-full bg-brand text-white ring-2 ring-white">
              <CircleCheck className="h-4 w-4" strokeWidth={2.4} />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="font-display text-3xl font-bold text-ink">{user.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 text-sm text-muted">
                <Folder className="h-4 w-4 text-ink/60" strokeWidth={1.9} />
                Main Career Path: <span className="font-medium text-ink">{user.careerPath}</span>
              </span>
              <span className="rounded-full bg-indigo/10 px-3 py-1 text-xs font-semibold text-indigo">
                {user.plan}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline">Edit Profile</Button>
            <Button variant="navy">Update CV</Button>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex flex-col gap-6">
            <section className="surface flex flex-1 flex-col p-7">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-tile text-teal">
                    <ChartLine className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <h2 className="font-display text-xl font-bold text-ink">Resume Score History</h2>
                </div>
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm font-medium text-muted transition hover:text-ink"
                >
                  Last 6 months
                  <ChevronDown className="h-4 w-4" strokeWidth={2.1} />
                </button>
              </div>

              <div className="mt-6 flex-1 rounded-2xl border border-ink/5 bg-canvas/40 p-4 sm:p-6">
                <ScoreHistoryChart />
              </div>
            </section>

            <div className="grid gap-4 sm:grid-cols-3">
              <section className="rounded-card bg-navy p-6 text-white shadow-card">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                  Jobs Matched
                </p>
                <p className="display mt-3 text-4xl">12</p>
                <p className="mt-4 flex items-center gap-2 text-xs text-white/70">
                  <Zap className="h-3.5 w-3.5" strokeWidth={2.2} />
                  3 high-priority matches
                </p>
              </section>

              <section className="rounded-card bg-tile p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Skill Mastery
                </p>
                <p className="display mt-3 text-4xl text-ink">64%</p>
                <ProgressBar
                  value={64}
                  height={8}
                  className="mt-5 bg-white/70"
                  barClassName="bg-navy"
                />
              </section>

              <section className="rounded-card bg-tile p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Next Milestone
                </p>
                <p className="mt-3 font-display text-xl font-bold text-ink">Behavioral Prep</p>
                <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                  <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                  Estimated: 4 hours
                </p>
              </section>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <section className="surface p-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-ink">Interview Performance</h2>
                <MessagesSquare className="h-5 w-5 text-ink/50" strokeWidth={1.9} />
              </div>

              <div className="mt-5 flex items-center gap-5">
                <RingProgress value={interviewPerformance.score} size={104} stroke={12} color="#5FB8B0">
                  <span className="font-display text-xl font-bold text-ink">{interviewPerformance.score}%</span>
                </RingProgress>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-teal">
                    <TrendingUp className="h-4 w-4" strokeWidth={2.2} />
                    {interviewPerformance.delta}
                  </p>
                  <p className="mt-1 text-sm text-muted">{interviewPerformance.note}</p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-tile/70 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Top Skills</p>
                <div className="mt-4 space-y-4">
                  {interviewPerformance.skills.map((skill) => (
                    <div key={skill.name} className="flex items-center gap-4">
                      <span className="w-32 shrink-0 text-sm text-ink">{skill.name}</span>
                      <ProgressBar value={skill.value} height={8} className="flex-1 bg-white/70" />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="surface flex flex-1 flex-col p-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-ink">Achievements</h2>
                <Trophy className="h-5 w-5 text-ink/50" strokeWidth={1.9} />
              </div>

              <div className="mt-5 space-y-3">
                {achievements.map((item) => {
                  const earned = item.state === "earned";
                  const Icon = achievementIcon[item.id as keyof typeof achievementIcon] ?? CalendarClock;
                  return (
                    <div
                      key={item.id}
                      className={cn(
                        "flex items-center gap-4 rounded-2xl p-4",
                        earned ? "bg-tile/70" : "border border-dashed border-ink/20",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
                          earned ? "bg-teal/10 text-teal" : "bg-tile text-ink/40",
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={cn("text-sm font-semibold", earned ? "text-ink" : "text-ink/50")}>
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">{item.caption}</p>
                      </div>
                      {!earned ? (
                        <span className="rounded-full bg-tile px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
                          Locked
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto pt-6 text-center">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition hover:gap-2.5"
                >
                  View All Badges
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
