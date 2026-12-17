import type { ReactNode } from "react";
import { Bell, Settings } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { user } from "@/lib/data";
import { cn } from "@/lib/utils";

function IconButton({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full text-ink/70 transition hover:bg-white hover:text-ink"
    >
      {children}
    </button>
  );
}

export function HeaderActions({ badge }: { badge?: ReactNode }) {
  return (
    <div className="flex items-center gap-1">
      {badge}
      <IconButton label="Notifications">
        <Bell className="h-[19px] w-[19px]" strokeWidth={1.9} />
      </IconButton>
      <IconButton label="Settings">
        <Settings className="h-[19px] w-[19px]" strokeWidth={1.9} />
      </IconButton>
      <Avatar src={user.avatar} name={user.name} size={36} className="ml-1 ring-2 ring-white" />
    </div>
  );
}

type PageHeaderProps = {
  title?: string;
  subtitle?: string;
  center?: boolean;
  badge?: ReactNode;
  className?: string;
};

export function PageHeader({ title, subtitle, center, badge, className }: PageHeaderProps) {
  return (
    <header className={cn("flex items-start gap-4 px-6 pt-6 sm:px-8 sm:pt-7", className)}>
      {center ? (
        <>
          <div className="hidden flex-1 lg:block" />
          <div className="flex-1 text-center">
            <h1 className="display text-2xl leading-tight text-ink sm:text-3xl md:text-[34px]">{title}</h1>
          </div>
          <div className="flex flex-1 justify-end">
            <HeaderActions badge={badge} />
          </div>
        </>
      ) : (
        <>
          <div className="min-w-0 flex-1">
            {title ? (
              <h1 className="display text-2xl leading-tight text-ink sm:text-[28px]">{title}</h1>
            ) : null}
            {subtitle ? (
              <p className="display mt-1 text-lg leading-snug text-ink sm:text-[22px]">{subtitle}</p>
            ) : null}
          </div>
          <HeaderActions badge={badge} />
        </>
      )}
    </header>
  );
}
