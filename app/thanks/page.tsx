"use client";

import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { useI18n } from "@/i18n/i18n";

export default function ThanksPage() {
  const { t } = useI18n();

  return (
    <MotionPage>
      <AppShell title={t("thanks.title")} subtitle={t("thanks.subtitle")}>
        <div className="flex flex-col gap-4">
          <Card className="bg-white/70 dark:bg-zinc-950/60">
            <CardBody>
              <div className="text-[14px] leading-6 text-zinc-700 dark:text-zinc-200">
                {t("thanks.body")}
              </div>
            </CardBody>
          </Card>

          <div className="grid gap-2">
            <Button href="/upload" className="w-full">
              {t("thanks.restartDemo")}
            </Button>
            <Button href="/settings" variant="secondary" className="w-full">
              {t("thanks.settings")}
            </Button>
            <Button href="/" variant="ghost" className="w-full">
              {t("thanks.home")}
            </Button>
          </div>
        </div>
      </AppShell>
    </MotionPage>
  );
}

