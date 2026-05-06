"use client";

import * as React from "react";
import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { I18nProvider } from "@/i18n/i18n";
import { initAnalytics } from "@/lib/analytics";

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  React.useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <I18nProvider>
      <AnimatePresence mode="wait" initial={false}>
        <div
          key={pathname}
          className="flex min-h-dvh flex-col"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          {children}
        </div>
      </AnimatePresence>
    </I18nProvider>
  );
}

