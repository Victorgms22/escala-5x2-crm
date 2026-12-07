import { afterEach, describe, expect, it, vi } from "vitest";

async function setup(id: string, allowed = true) {
  vi.resetModules();
  vi.doMock("../lib/checkout-config", async (original) => ({
    ...(await original<typeof import("../lib/checkout-config")>()),
    META_PIXEL_ID: id,
  }));
  let permitted = allowed;
  let listener: (() => void) | undefined;
  vi.doMock("../lib/consent", () => ({
    canTrack: vi.fn(async () => permitted),
    readChoice: vi.fn(() => (permitted ? null : "denied")),
    onConsentChange: vi.fn((callback: () => void) => {
      listener = callback;
      return vi.fn();
    }),
  }));
  const module = await import("../lib/meta-pixel");
  return {
    ...module,
    revoke: () => {
      permitted = false;
      listener?.();
    },
  };
}
afterEach(() => {
  delete window.fbq;
  delete window._fbq;
  document.getElementById("meta-pixel-script")?.remove();
  vi.doUnmock("../lib/checkout-config");
  vi.doUnmock("../lib/consent");
  vi.restoreAllMocks();
});
describe("Eventos Meta", () => {
  it.each(["", "COLE_O_ID_AQUI"])(
    "não carrega nem envia eventos sem ID verdadeiro (%s)",
    async (id) => {
      const pixel = await setup(id);
      const stop = pixel.startPageTracking();
      pixel.trackCheckout();
      await Promise.resolve();
      expect(window.fbq).toBeUndefined();
      expect(document.getElementById("meta-pixel-script")).toBeNull();
      stop();
    },
  );
  it("envia PageView e ViewContent com o produto e preço exatos apenas uma vez", async () => {
    const pixel = await setup("123456789");
    const stop = pixel.startPageTracking();
    await vi.waitFor(() =>
      expect(window.fbq?.queue.filter((a) => a[0] === "track")).toHaveLength(2),
    );
    const queue = window.fbq?.queue ?? [];
    expect(queue).toContainEqual(["init", "123456789", {}, { agent: "lovable" }]);
    const events = queue.filter((a) => a[0] === "track");
    expect(events.map((a) => a[1])).toEqual(["PageView", "ViewContent"]);
    expect(events[1]?.[2]).toEqual({ content_name: "Escala 5x2", value: 27.9, currency: "BRL" });
    expect(window._fbq).toBe(window.fbq);
    expect(window.fbq?.push).toBe(window.fbq);
    const second = pixel.startPageTracking();
    await Promise.resolve();
    expect(queue.filter((a) => a[0] === "track")).toHaveLength(2);
    expect(document.querySelectorAll("#meta-pixel-script")).toHaveLength(1);
    stop();
    second();
  });
  it("InitiateCheckout por clique, sem Purchase", async () => {
    const pixel = await setup("123456789");
    const stop = pixel.startPageTracking();
    await vi.waitFor(() =>
      expect(window.fbq?.queue.filter((a) => a[0] === "track")).toHaveLength(2),
    );
    pixel.trackCheckout();
    pixel.trackCheckout();
    await vi.waitFor(() =>
      expect(window.fbq?.queue.filter((a) => a[1] === "InitiateCheckout")).toHaveLength(2),
    );
    expect(window.fbq?.queue.some((a) => a[1] === "Purchase")).toBe(false);
    expect(window.fbq?.queue.filter((a) => a[1] === "InitiateCheckout").map((a) => a[2])).toEqual([
      { content_name: "Escala 5x2", value: 27.9, currency: "BRL" },
      { content_name: "Escala 5x2", value: 27.9, currency: "BRL" },
    ]);
    stop();
  });
  it("bloqueia antes da autorização e aplica a retirada sem recarregar", async () => {
    const blocked = await setup("123456789", false);
    blocked.startPageTracking();
    blocked.trackCheckout();
    await Promise.resolve();
    expect(window.fbq).toBeUndefined();
    const pixel = await setup("123456789");
    const stop = pixel.startPageTracking();
    await vi.waitFor(() =>
      expect(window.fbq?.queue.filter((a) => a[0] === "track")).toHaveLength(2),
    );
    pixel.revoke();
    pixel.trackCheckout();
    await vi.waitFor(() => expect(window.fbq?.queue).toContainEqual(["consent", "revoke"]));
    expect(window.fbq?.queue.filter((a) => a[0] === "track")).toHaveLength(2);
    stop();
  });
});
