export type PaymentMode = "test" | "live";

// Shared display text contains no credentials or environment access.
export function getDonationConfirmation(mode: PaymentMode) {
  return mode === "live"
    ? {
        heading: "Donation confirmed",
        message: "Thank you! Your donation has been received and confirmed.",
      }
    : {
        heading: "Test donation confirmed",
        message: "Your test donation has been confirmed. No real money was charged.",
      };
}
