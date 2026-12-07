import { CHECKOUT_DELAY_MS, CHECKOUT_URL } from "./checkout-config";

/** Append instead of replacing: preserve all destination and incoming values, even repeated keys. */
export function buildCheckoutUrl(search: string, checkout = CHECKOUT_URL): string {
  const incoming = new URLSearchParams(search);
  if (incoming.size === 0) return checkout;
  const destination = new URL(checkout);
  incoming.forEach((value, key) => destination.searchParams.append(key, value));
  return destination.toString();
}

export function scheduleCheckout(
  search: string,
  track: () => void,
  navigate: (url: string) => void,
  schedule: (callback: () => void, delay: number) => unknown = setTimeout,
): void {
  const destination = buildCheckoutUrl(search);
  // A blocked pixel must never prevent checkout.
  try {
    track();
  } finally {
    schedule(() => navigate(destination), CHECKOUT_DELAY_MS);
  }
}
