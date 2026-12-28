"use client";

import posthog from "posthog-js";
import { useEffect } from "react";

/** Starts the shop's analytics. Nothing is sent without a project key. */
export function Analytics() {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (!key) return;
    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com",
      defaults: "2025-05-24",
      person_profiles: "identified_only",
    });
  }, []);
  return null;
}

/** Records something a shopper did. */
export function capture(event: string, properties?: Record<string, string | number>) {
  if (posthog.__loaded) posthog.capture(event, properties);
}
