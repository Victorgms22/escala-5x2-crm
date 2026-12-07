import { CONTENT, META_PIXEL_ID, hasPixelId, CHECKOUT_DELAY_MS } from "./checkout-config";
import { canTrack, onConsentChange, readChoice } from "./consent";

type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push?: Pixel;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}
let initialized = false;
let viewed = false;

function install(): Pixel {
  if (!window.fbq) {
    const pixel: Pixel = Object.assign(
      function (...args: unknown[]) {
        if (pixel.callMethod) pixel.callMethod.apply(pixel, args);
        else pixel.queue.push(args);
      },
      { queue: [] as unknown[][], loaded: true, version: "2.0" },
    );
    pixel.push = pixel;
    window.fbq = pixel;
    window._fbq = pixel;
  }
  const pixel = window.fbq;
  if (!initialized) {
    pixel("init", META_PIXEL_ID.trim(), {}, { agent: "lovable" });
    const script = document.createElement("script");
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.defer = true;
    script.id = "meta-pixel-script";
    document.head.appendChild(script);
    initialized = true;
  }
  pixel("consent", "grant");
  return pixel;
}

async function send(
  event: "PageView" | "ViewContent" | "InitiateCheckout",
  deadline = Infinity,
): Promise<void> {
  if (!hasPixelId(META_PIXEL_ID) || typeof window === "undefined") return;
  if (
    !(await canTrack("advertising")) ||
    Date.now() >= deadline ||
    readChoice("advertising") === "denied"
  )
    return;
  const pixel = install();
  pixel("track", event, event === "PageView" ? {} : CONTENT, { eventID: crypto.randomUUID() });
}

export function startPageTracking(): () => void {
  let stopped = false;
  const synchronize = async () => {
    if (!hasPixelId(META_PIXEL_ID)) return;
    const permitted = await canTrack("advertising");
    if (stopped) return;
    if (!permitted || readChoice("advertising") === "denied") {
      window.fbq?.("consent", "revoke");
      return;
    }
    if (!viewed) {
      viewed = true;
      await send("PageView");
      await send("ViewContent");
    }
  };
  void synchronize();
  const unsubscribe = onConsentChange(() => {
    void synchronize();
  });
  return () => {
    stopped = true;
    unsubscribe();
  };
}

export function trackCheckout(): void {
  // Never send a late event after navigation while waiting on a location lookup.
  void send("InitiateCheckout", Date.now() + CHECKOUT_DELAY_MS);
}
