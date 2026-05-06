"use client";

import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { useI18n } from "@/i18n/i18n";
import { track } from "@/lib/analytics";

export default function Home() {
  const { t } = useI18n();

  return (
    <MotionPage>
      <AppShell hideChrome>
        <div className="flex flex-1 flex-col justify-center py-10 sm:py-14">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-2xl bg-zinc-900 text-white shadow-[0_1px_0_rgba(255,255,255,0.08),0_12px_30px_rgba(0,0,0,0.16)] dark:bg-white dark:text-zinc-900 dark:shadow-[0_1px_0_rgba(0,0,0,0.04),0_14px_40px_rgba(0,0,0,0.55)] flex items-center justify-center text-[13px] font-semibold">
                R
              </div>
              <div className="text-[14px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {t("app.name")}
              </div>
            </div>
            <Link
              href="/settings"
              className="text-[13px] font-semibold text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
            >
              {t("nav.settings")}
            </Link>
          </div>

          <div className="text-[40px] sm:text-[44px] font-semibold leading-[1.02] tracking-tight text-zinc-900 dark:text-zinc-50">
            {t("welcome.headline")}
          </div>
          <div className="mt-4 text-[16px] sm:text-[17px] leading-7 text-zinc-600 dark:text-zinc-400">
            {t("welcome.subtext")}
          </div>

          <div className="mt-8">
            <Button href="/upload" className="w-full" onClick={() => track("clicked_try_demo")}>
              {t("welcome.cta")}
            </Button>
          </div>

          <div className="mt-5">
            <Card className="bg-white/70 dark:bg-zinc-950/60">
              <CardBody>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 h-9 w-9 rounded-2xl bg-zinc-50 border border-zinc-200/70 dark:bg-white/5 dark:border-white/10 flex items-center justify-center text-[12px] font-semibold text-zinc-700 dark:text-zinc-200">
                    IQ
                  </div>
                  <div className="text-[13px] leading-6 text-zinc-600 dark:text-zinc-400">
                    {t("welcome.note")}
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </AppShell>
    </MotionPage>
  );
}
