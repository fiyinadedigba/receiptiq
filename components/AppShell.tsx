"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/i18n";

function GearIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" />
      <path d="M19.4 15a7.8 7.8 0 0 0 .1-1l2-1.2-2-3.4-2.3.7a8.2 8.2 0 0 0-1.7-1l-.3-2.4H11l-.3 2.4a8.2 8.2 0 0 0-1.7 1l-2.3-.7-2 3.4 2 1.2a7.8 7.8 0 0 0 .1 1 7.8 7.8 0 0 0-.1 1l-2 1.2 2 3.4 2.3-.7a8.2 8.2 0 0 0 1.7 1l.3 2.4h4.1l.3-2.4a8.2 8.2 0 0 0 1.7-1l2.3.7 2-3.4-2-1.2a7.8 7.8 0 0 0-.1-1Z" />
    </svg>
  );
}

export function AppShell({
  children,
  title,
  subtitle,
  hideChrome,
}: {
  children: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  hideChrome?: boolean;
}) {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <div className="flex min-h-dvh flex-col">
      {hideChrome ? null : (
        <header className="sticky top-0 z-10 border-b border-zinc-200/60 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:border-white/10 dark:bg-zinc-950/55 dark:supports-[backdrop-filter]:bg-zinc-950/45">
          <div className="mx-auto flex w-full max-w-lg items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-2xl bg-zinc-900 text-white shadow-[0_1px_0_rgba(255,255,255,0.08),0_10px_30px_rgba(0,0,0,0.18)] dark:bg-white dark:text-zinc-900 dark:shadow-[0_1px_0_rgba(0,0,0,0.04),0_14px_40px_rgba(0,0,0,0.55)] flex items-center justify-center text-[13px] font-semibold">
                R
              </div>
              <div className="text-[14px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {t("app.name")}
              </div>
            </Link>
            <Link
              href="/settings"
              aria-label={t("nav.settings")}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 hover:shadow-md",
                "dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-white/10",
                pathname === "/settings" && "ring-2 ring-zinc-900/10 dark:ring-white/10",
              )}
            >
              <GearIcon />
            </Link>
          </div>
        </header>
      )}

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 py-6 sm:px-5 sm:py-8">
        {title ? (
          <div className="mb-6 sm:mb-7">
            <div className="text-[30px] sm:text-[34px] font-semibold leading-[1.06] tracking-tight text-zinc-900 dark:text-zinc-50">
              {title}
            </div>
            {subtitle ? (
              <div className="mt-2 text-[15px] sm:text-[16px] leading-6 sm:leading-7 text-zinc-600 dark:text-zinc-400">
                {subtitle}
              </div>
            ) : null}
          </div>
        ) : null}

        {children}
      </main>
    </div>
  );
}

