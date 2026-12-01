import { siteConfig } from "@/config/siteConfig";

type AnalyticsEventName =
  | "estimator_started"
  | "estimator_completed"
  | "consultation_booked"
  | "whatsapp_clicked";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}

export async function submitLeadToWebhook(payload: Record<string, unknown>) {
  if (!siteConfig.brand.webhookUrl) {
    // Graceful no-op when webhook URL is not yet configured
    return { ok: true, simulated: true };
  }
  const res = await fetch(siteConfig.brand.webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      submittedAt: new Date().toISOString(),
      source: "helabellah-events-web",
    }),
  });
  return { ok: res.ok, simulated: false };
}

export function formatNGN(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUSD(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
