import "server-only";

import type { PaymentMode } from "./payment-mode";

export function getPaymentMode(): PaymentMode {
  // Existing deployments remain in test mode until deliberately configured.
  const mode = process.env.PAYSTACK_MODE ?? "test";
  if (mode !== "test" && mode !== "live") {
    throw new Error("Invalid payment mode.");
  }
  return mode;
}

export function getPaystackConfig() {
  const mode = getPaymentMode();
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  const prefix = `sk_${mode}_`;

  if (!secretKey?.startsWith(prefix) || secretKey.length <= prefix.length) {
    throw new Error("Payment key does not match the configured mode.");
  }

  if (
    mode === "live" &&
    process.env.VERCEL_ENV &&
    process.env.VERCEL_ENV !== "production"
  ) {
    throw new Error("Live payments are unavailable outside Vercel production.");
  }

  return { mode, secretKey };
}

export function getPaymentAppUrl(mode: PaymentMode) {
  const url = new URL(process.env.APP_URL ?? "");
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== "/" ||
    (mode === "live" && url.protocol !== "https:")
  ) {
    throw new Error("Invalid payment return URL.");
  }
  return url.origin;
}
