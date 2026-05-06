"use client";

import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { useI18n } from "@/i18n/i18n";
import { savingsInsights } from "@/lib/mock";
import { cn } from "@/lib/cn";

export default function SavingsPage() {
  const { t } = useI18n();

  return (
    <MotionPage>
      <AppShell title={t("savings.title")} subtitle={t("savings.subtitle")}>
        <div className="flex flex-col gap-4">
          <div className="grid gap-3">
            {savingsInsights.map((s) => (
              <Card key={s.titleKey} className="overflow-hidden">
                <CardHeader
                  title={
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex h-2.5 w-2.5 rounded-full",
                          s.tone === "positive"
                            ? "bg-emerald-500/80"
                            : "bg-zinc-400/70 dark:bg-zinc-500/70",
                        )}
                        aria-hidden="true"
                      />
                      <span>{t(s.titleKey)}</span>
                    </div>
                  }
                />
                <CardBody>
                  <div className="text-[14px] leading-6 text-zinc-700 dark:text-zinc-200">
                    {t(s.bodyKey)}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          <div className="rounded-3xl border border-zinc-200/70 bg-white/70 p-4 text-[12px] leading-5 text-zinc-600 shadow-sm dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-300">
            {t("savings.disclaimer")}
          </div>

          <Button href="/subscribe" className="w-full">
            {t("nav.next")}
          </Button>
        </div>
      </AppShell>
    </MotionPage>
  );
}

