"use client";

import posthog from "posthog-js";

export type AnalyticsEvent =
  | "clicked_try_demo"
  | "viewed_summary_screen"
  | "clicked_savings_opportunities"
  | "joined_waitlist"
  | "clicked_would_pay"
  | "clicked_free_version"
  | "selected_interest_option";

export function initAnalytics() {
  if (typeof window === "undefined") return;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;

  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com";

  if ((posthog as any).__receiptiq_inited) return;
  (posthog as any).__receiptiq_inited = true;

  posthog.init(key, {
    api_host: host,
    capture_pageview: false,
    capture_pageleave: true,
    autocapture: false,
  });
}

export function track(event: AnalyticsEvent, properties?: Record<string, any>) {
  try {
    initAnalytics();
    if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
    posthog.capture(event, properties);
  } catch {
    // analytics should never break the UX
  }
}

