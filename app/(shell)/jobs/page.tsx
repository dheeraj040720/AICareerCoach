import { Bookmark, Briefcase, MapPin, SlidersHorizontal, Wallet } from "lucide-react";
import { PageHeader } from "@/components/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { jobMatches } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters = ["Best Match", "Remote", "Design Systems", "Senior"];

export default function JobsPage() {
  return (
    <>
      <PageHeader
        title="Job Matches"
        badge={<Badge tone="mint">12 matched roles</Badge>}
      />

      <div className="flex-1 px-6 pb-10 pt-6 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((filter, index) => (
            <span
              key={filter}
              className={cn(
                "cursor-default rounded-full px-4 py-2 text-sm font-medium transition",
                index === 0
                  ? "bg-navy text-white"
                  : "border border-ink/10 bg-white text-ink/70 hover:border-ink/20",
              )}
            >
              {filter}
            </span>
          ))}
          <button
            type="button"
            className="ml-auto inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-ink/20"
          >
            <SlidersHorizontal className="h-4 w-4 text-ink/60" strokeWidth={1.9} />
            Filters
          </button>
        </div>

        <p className="mt-5 text-sm text-muted">
          <span className="font-semibold text-ink">3 high-priority matches</span> to review this week, ranked by
          your placement readiness.
        </p>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {jobMatches.map((job) => (
            <article key={job.id} className="surface flex flex-col p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-tile text-navy">
                  <Briefcase className="h-5 w-5" strokeWidth={1.9} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-ink">{job.role}</h3>
                    <Badge tone="mint">{job.match}% match</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {job.company} <span className="text-ink/30">•</span> {job.posted}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`Save ${job.role}`}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/40 transition hover:bg-tile hover:text-navy"
                >
                  <Bookmark className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
                  {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Wallet className="h-3.5 w-3.5" strokeWidth={2} />
                  {job.salary}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-tile px-2.5 py-1 text-[11px] font-medium text-ink/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3 pt-1">
                <Button variant="navy" size="sm" className="px-5">
                  Apply Now
                </Button>
                <Button variant="ghost" size="sm">
                  View role
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
