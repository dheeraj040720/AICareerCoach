import { cn } from "@/lib/utils";

/**
 * The product mark: a navy tile holding a lens with a small spark, echoing the
 * "insight / coach" idea used across the mockups.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-white",
        className,
      )}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle cx="11" cy="11" r="6.2" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M11 8.4l2.1 1.25v2.7L11 13.6l-2.1-1.25v-2.7L11 8.4z"
          fill="currentColor"
        />
        <path d="M15.6 15.6L20 20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <div className={cn("leading-none", className)}>
      <p className="display text-[15px] tracking-tight text-ink">AI CAREER COACH</p>
      <p className="mt-1 text-[11px] font-medium tracking-wide text-muted">Career Mentor</p>
    </div>
  );
}
