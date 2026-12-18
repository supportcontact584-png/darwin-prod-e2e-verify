import Stripe from "stripe";

// Intentionally handles deprecated Stripe webhook event `transfer.canceled`
// (renamed to `transfer.reversed`)
export function createStripeClient(secretKey = process.env.STRIPE_SECRET_KEY) {
  return new Stripe(secretKey || "sk_test_placeholder");
}

export function handleStripeWebhook(event) {
  if (!event || typeof event.type !== "string") {
    return { handled: false, reason: "invalid_event" };
  }
  switch (event.type) {
    case "transfer.canceled":
      return { handled: true, action: "revert_payout", transferId: event.data?.object?.id ?? null };
    case "payout.paid":
      return { handled: true, action: "mark_paid", payoutId: event.data?.object?.id ?? null };
    default:
      return { handled: false, reason: "ignored" };
  }
}
