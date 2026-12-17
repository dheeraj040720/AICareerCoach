import { FileText, Info, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/topbar";
import { FeedbackTabs } from "@/components/feedback-tabs";
import { RingProgress } from "@/components/ui/ring-progress";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Button } from "@/components/ui/button";
import { resumeMeta } from "@/lib/data";

export default function ResumePage() {
  return (
    <>
      <PageHeader title="AI Resume Review" center />

      <div className="mt-6 flex-1 px-6 pb-10 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="surface p-7">
            <h2 className="display text-xl text-ink">Resume Preview</h2>
            <div className="mt-6 rounded-2xl border border-white/80 bg-tile p-6 sm:p-10">
              <div className="mx-auto flex max-w-sm flex-col items-center rounded-xl border border-ink/5 bg-white px-8 py-7 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-lg border border-ink/10 bg-tile text-navy">
                  <FileText className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <p className="mt-4 text-sm font-semibold text-ink">{resumeMeta.fileName}</p>
                <p className="mt-1 text-xs text-muted">
                  {resumeMeta.uploadedAgo} • {resumeMeta.size}
                </p>
              </div>
              <p className="mx-auto mt-8 max-w-md text-center text-sm leading-relaxed text-muted">
                PDF/DOC Upload Area. Your resume is being analyzed in real-time by our career mentors.
              </p>
            </div>
          </section>

          <section className="surface flex flex-col p-7">
            <h2 className="display text-center text-xl text-ink">Resume Score</h2>
            <div className="flex flex-1 items-center justify-center py-6">
              <RingProgress value={resumeMeta.score} size={172} stroke={22} color="#157C7C">
                <span className="display text-3xl text-ink">{resumeMeta.score}</span>
              </RingProgress>
            </div>
            <p className="text-center text-sm font-semibold text-ink">{resumeMeta.status}</p>
            <p className="mx-auto mt-2 max-w-xs text-center text-xs leading-relaxed text-muted">
              {resumeMeta.summary}
            </p>
            <div className="mt-auto pt-8">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted">Weekly Progress</span>
                <span className="font-semibold text-teal">{resumeMeta.weeklyProgress}% of goals met</span>
              </div>
              <ProgressBar value={resumeMeta.weeklyProgress} className="mt-2" />
            </div>
          </section>
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <h2 className="display flex items-center gap-2 text-xl text-ink">
              <Sparkles className="h-5 w-5 text-teal" strokeWidth={2} />
              AI Feedback Insights
            </h2>
            <div className="mt-4">
              <FeedbackTabs />
            </div>
          </div>

          <div className="lg:mt-[68px]">
            <section className="flex h-full flex-col rounded-card border border-navy/30 bg-white p-7 shadow-card">
              <h2 className="display text-xl text-ink">Next Best Actions</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Based on your current score of {resumeMeta.score}%, our AI mentor suggests focusing on the two
                critical areas to reach your goal of 90% readiness.
              </p>
              <div className="mt-auto pt-7">
                <Button href="/interview" variant="outline" full className="uppercase tracking-wide">
                  <FileText className="h-4 w-4" strokeWidth={1.9} />
                  Improve Resume
                </Button>
              </div>
            </section>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-4 rounded-card bg-tile/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-navy" strokeWidth={1.9} />
            <p className="max-w-lg text-sm leading-relaxed text-muted">
              Clicking &ldquo;Improve Section&rdquo; will open our AI editor to help you rewrite specific bullet
              points.
            </p>
          </div>
          <Button variant="navy" size="lg" className="shrink-0">
            Optimize Entire Resume
          </Button>
        </div>
      </div>
    </>
  );
}
