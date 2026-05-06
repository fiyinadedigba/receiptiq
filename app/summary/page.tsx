"use client";

import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { useI18n } from "@/i18n/i18n";
import { summary } from "@/lib/mock";
import * as React from "react";
import { track } from "@/lib/analytics";

function formatEUR(value: number) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(value);
}

function formatSignedEUR(value: number) {
  const s = formatEUR(Math.abs(value));
  return value >= 0 ? `+${s}` : `-${s}`;
}

export default function SummaryPage() {
  const { t } = useI18n();

  React.useEffect(() => {
    track("viewed_summary_screen");
  }, []);

  return (
    <MotionPage>
      <AppShell title={t("summary.title")}>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Card>
              <CardHeader title={t("summary.thisMonth")} />
              <CardBody>
                <div className="text-[26px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {formatEUR(summary.thisMonth)}
                </div>
                <div className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">
                  {t("upload.receiptCard.date")} {new Date().toLocaleDateString()}
                </div>
              </CardBody>
            </Card>
            <Card>
              <CardHeader title={t("summary.lastMonth")} />
              <CardBody>
                <div className="text-[26px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {formatEUR(summary.lastMonth)}
                </div>
                <div className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">
                  {t("summary.difference")} {formatSignedEUR(summary.difference)}
                </div>
              </CardBody>
            </Card>
          </div>

          <Card className="overflow-hidden">
            <CardHeader title={t("summary.topReason")} />
            <CardBody>
              <div className="rounded-2xl border border-zinc-200/70 bg-zinc-50 p-4 text-[14px] leading-6 text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200">
                {t(summary.topReasonKey)}
              </div>
            </CardBody>
          </Card>

          <Button href="/breakdown" className="w-full">
            {t("nav.next")}
          </Button>
        </div>
      </AppShell>
    </MotionPage>
  );
}

