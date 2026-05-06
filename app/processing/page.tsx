"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Card, CardBody } from "@/components/ui/Card";
import { useI18n } from "@/i18n/i18n";

export default function ProcessingPage() {
  const { t } = useI18n();
  const router = useRouter();
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const id = window.setTimeout(() => router.push("/summary"), 1700);
    return () => window.clearTimeout(id);
  }, [router]);

  return (
    <MotionPage>
      <AppShell title={t("processing.title")} subtitle={t("processing.subtitle")}>
        <Card>
          <CardBody>
            <div className="flex items-center gap-4">
              <motion.div
                aria-hidden="true"
                className="relative h-12 w-12"
                animate={{ rotate: 360 }}
                transition={
                  reduce ? { duration: 0 } : { repeat: Infinity, duration: 1.1, ease: "linear" }
                }
              >
                <div className="absolute inset-0 rounded-full border-2 border-zinc-200/80 dark:border-white/10" />
                <div className="absolute inset-0 rounded-full border-2 border-zinc-900 border-t-transparent dark:border-white dark:border-t-transparent" />
              </motion.div>
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-50">
                  {t("processing.title")}
                </div>
                <div className="mt-1 text-[13px] leading-5 text-zinc-600 dark:text-zinc-400">
                  {t("processing.subtitle")}
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </AppShell>
    </MotionPage>
  );
}

