"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { ReceiptCard } from "@/components/ReceiptCard";
import { useI18n } from "@/i18n/i18n";
import { sampleReceipt } from "@/lib/mock";

export default function UploadPage() {
  const { t } = useI18n();
  const router = useRouter();
  const fileRef = React.useRef<HTMLInputElement | null>(null);

  return (
    <MotionPage>
      <AppShell title={t("upload.title")} subtitle={t("upload.subtitle")}>
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader title={t("upload.uploadCta")} />
            <CardBody>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={() => {
                  // MVP: no real upload yet — jump to demo processing.
                  router.push("/processing");
                }}
              />
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => fileRef.current?.click()}
              >
                {t("upload.uploadCta")}
              </Button>
              <div className="mt-3 text-[12px] leading-5 text-zinc-500 dark:text-zinc-400">
                {t("processing.subtitle")}
              </div>
            </CardBody>
          </Card>

          <div className="grid gap-3">
            <ReceiptCard
              receipt={sampleReceipt}
              labels={{
                store: t("upload.receiptCard.store"),
                total: t("upload.receiptCard.total"),
                items: t("upload.receiptCard.items"),
                date: t("upload.receiptCard.date"),
              }}
            />
            <Button className="w-full" onClick={() => router.push("/processing")}>
              {t("upload.sample")}
            </Button>
          </div>
        </div>
      </AppShell>
    </MotionPage>
  );
}

