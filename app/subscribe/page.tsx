"use client";

import * as React from "react";
import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/ui/MotionPage";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { useI18n } from "@/i18n/i18n";
import { cn } from "@/lib/cn";
import { track } from "@/lib/analytics";
import { useRouter } from "next/navigation";

type PricingChoice = "pay3" | "freeOnly" | null;
type InterestChoice = "understanding" | "saving" | "priceComparison" | "habits" | null;

export default function SubscribePage() {
  const { t } = useI18n();
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [choice, setChoice] = React.useState<PricingChoice>(null);
  const [submitted, setSubmitted] = React.useState(false);
  const [interest, setInterest] = React.useState<InterestChoice>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  return (
    <MotionPage>
      <AppShell title={t("subscribe.title")} subtitle={t("subscribe.subtitle")}>
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader title={t("subscribe.title")} />
            <CardBody>
              {submitted ? (
                <div className="flex flex-col gap-3">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-[14px] font-semibold text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
                    {t("subscribe.success")}
                  </div>

                  <div className="mt-1 text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
                    {t("subscribe.interestTitle")}
                  </div>
                  <div className="grid gap-2">
                    <ChoiceRow
                      selected={interest === "understanding"}
                      onClick={() => {
                        setInterest("understanding");
                        track("selected_interest_option", { option: "understanding" });
                      }}
                      label={t("subscribe.interest.understanding")}
                    />
                    <ChoiceRow
                      selected={interest === "saving"}
                      onClick={() => {
                        setInterest("saving");
                        track("selected_interest_option", { option: "saving" });
                      }}
                      label={t("subscribe.interest.saving")}
                    />
                    <ChoiceRow
                      selected={interest === "priceComparison"}
                      onClick={() => {
                        setInterest("priceComparison");
                        track("selected_interest_option", { option: "priceComparison" });
                      }}
                      label={t("subscribe.interest.priceComparison")}
                    />
                    <ChoiceRow
                      selected={interest === "habits"}
                      onClick={() => {
                        setInterest("habits");
                        track("selected_interest_option", { option: "habits" });
                      }}
                      label={t("subscribe.interest.habits")}
                    />
                  </div>

                  <div className="mt-1 flex flex-col gap-2">
                    <Button
                      className="w-full"
                      disabled={!interest}
                      onClick={() => router.push("/thanks")}
                    >
                      {t("subscribe.finish")}
                    </Button>
                    <button
                      type="button"
                      className="text-[13px] font-semibold text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                      onClick={() => router.push("/thanks")}
                    >
                      {t("subscribe.skipQuestion")}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="flex flex-col gap-3"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setError(null);
                    setIsSubmitting(true);
                    try {
                      const resp = await fetch("/api/waitlist", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          email,
                          pricing: choice,
                        }),
                      });

                      if (!resp.ok) {
                        setError(t("subscribe.errorGeneric"));
                        return;
                      }

                      track("joined_waitlist", { pricing: choice ?? "none" });
                      setSubmitted(true);
                    } finally {
                      setIsSubmitting(false);
                    }
                  }}
                >
                  <label className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
                    {t("subscribe.emailLabel")}
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("subscribe.emailPlaceholder")}
                    inputMode="email"
                    className={cn(
                      "h-12 w-full rounded-2xl border border-zinc-200 bg-white px-4 text-[15px] text-zinc-900 shadow-sm outline-none",
                      "placeholder:text-zinc-400 focus:ring-2 focus:ring-zinc-900/10",
                      "dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:ring-white/10",
                    )}
                  />

                  <div className="text-[12px] leading-5 text-zinc-500 dark:text-zinc-400">
                    {t("subscribe.privacy")}
                  </div>

                  <div className="mt-2 text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
                    {t("subscribe.pricingQuestion")}
                  </div>
                  <div className="grid gap-2">
                    <ChoiceRow
                      selected={choice === "pay3"}
                      onClick={() => {
                        setChoice("pay3");
                        track("clicked_would_pay");
                      }}
                      label={t("subscribe.pricePay3")}
                    />
                    <ChoiceRow
                      selected={choice === "freeOnly"}
                      onClick={() => {
                        setChoice("freeOnly");
                        track("clicked_free_version");
                      }}
                      label={t("subscribe.priceFreeOnly")}
                    />
                  </div>

                  {error ? (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-[13px] font-semibold text-rose-900 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-200">
                      {error}
                    </div>
                  ) : null}

                  <Button className="mt-2 w-full" type="submit" disabled={isSubmitting}>
                    {t("subscribe.join")}
                  </Button>
                </form>
              )}
            </CardBody>
          </Card>

          <Button href="/" variant="ghost" className="w-full">
            {t("nav.back")}
          </Button>
        </div>
      </AppShell>
    </MotionPage>
  );
}

function ChoiceRow({
  selected,
  onClick,
  label,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors",
        selected
          ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900"
          : "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-white/10",
      )}
    >
      <div className="text-[14px] font-semibold">{label}</div>
      <div
        className={cn(
          "h-5 w-5 rounded-full border",
          selected
            ? "border-white bg-white/20 dark:border-zinc-900 dark:bg-zinc-900/15"
            : "border-zinc-300 dark:border-white/20",
        )}
        aria-hidden="true"
      />
    </button>
  );
}

