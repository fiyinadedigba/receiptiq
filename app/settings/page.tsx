"use client";

import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useI18n } from "@/i18n/i18n";

export default function SettingsPage() {
  const { t } = useI18n();

  return (
    <MotionPage>
      <AppShell title={t("settings.title")} subtitle={t("settings.subtitle")}>
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader title={t("language.label")} />
            <CardBody className="pt-0">
              <LanguageSwitcher />
            </CardBody>
          </Card>
        </div>
      </AppShell>
    </MotionPage>
  );
}

