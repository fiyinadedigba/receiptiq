import * as React from "react";
import { cn } from "@/lib/cn";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-zinc-200/70 bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_14px_50px_rgba(0,0,0,0.07)]",
        "dark:border-white/10 dark:bg-zinc-950 dark:shadow-[0_1px_0_rgba(255,255,255,0.06),0_22px_70px_rgba(0,0,0,0.6)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  className,
  right,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4 px-5 pt-5 pb-4 border-b border-zinc-200/60",
        "dark:border-white/10",
        className,
      )}
    >
      <div className="min-w-0">
        <div className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </div>
        {subtitle ? (
          <div className="mt-1 text-[13px] leading-5 text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </div>
        ) : null}
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
}

export function CardBody({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("px-5 pb-5 pt-4", className)}>{children}</div>;
}

