"use client";

import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { useI18n } from "@/i18n/i18n";
import { basketExtraItems, breakdown, itemInsights } from "@/lib/mock";
import { cn } from "@/lib/cn";
import { track } from "@/lib/analytics";

function formatDeltaEUR(value: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    signDisplay: "always",
  }).format(value);
}

export default function BreakdownPage() {
  const { t } = useI18n();

  return (
    <MotionPage>
      <AppShell title={t("breakdown.title")} subtitle={t("breakdown.subtitle")}>
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader title={t("breakdown.title")} />
            <CardBody>
              <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                {t("breakdown.itemsTitle")}
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {itemInsights.map((it) => (
                  <div
                    key={it.itemKey}
                    className="rounded-2xl border border-zinc-200/70 bg-zinc-50 px-4 py-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-50">
                          {t(it.itemKey)}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full border px-2.5 py-1 text-[12px] font-semibold",
                              "border-zinc-200 bg-white text-zinc-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200",
                            )}
                          >
                            {t(`breakdown.reasons.${it.reason}`)}
                          </span>
                          <span className="text-[12px] leading-5 text-zinc-600 dark:text-zinc-400">
                            {t(it.contextKey)}
                          </span>
                        </div>
                      </div>
                      <div className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-50">
                        {formatDeltaEUR(it.delta)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-zinc-200/70 bg-white p-4 text-[13px] leading-6 text-zinc-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200">
                {t("breakdown.basketDelta", { count: basketExtraItems })}
              </div>

              <div className="mt-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                {t("breakdown.categoriesTitle")}
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {breakdown.map((b) => (
                  <div
                    key={b.labelKey}
                    className="flex items-center justify-between rounded-2xl border border-zinc-200/70 bg-zinc-50 px-4 py-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-50">
                      {t(b.labelKey)}
                    </div>
                    <div className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-50">
                      {formatDeltaEUR(b.delta)}
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Button
            href="/savings"
            className="w-full"
            onClick={() => track("clicked_savings_opportunities")}
          >
            {t("nav.next")}
          </Button>
        </div>
      </AppShell>
    </MotionPage>
  );
}

