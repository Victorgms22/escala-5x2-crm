import { afterEach, describe, expect, it, vi } from "vitest";

async function consent(country: string, ok = true) {
  vi.resetModules();
  localStorage.clear();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok, text: async () => `h=${location.hostname}\nloc=${country}\n` })),
  );
  return import("../lib/consent");
}
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});
describe("Autorização regional", () => {
  it("Brasil permite eventos comuns sem aviso, respeitando recusa", async () => {
    const api = await consent("BR");
    expect(await api.needsAnswer(["analytics", "advertising"])).toBe(false);
    expect(await api.canTrack("advertising")).toBe(true);
    api.saveChoices({ advertising: "denied" });
    expect(await api.canTrack("advertising")).toBe(false);
  });
  it.each(["DE", "CA", "GB", "CH", "XX"])("aguarda autorização em %s", async (country) => {
    const api = await consent(country);
    expect(await api.needsAnswer(["analytics", "advertising"])).toBe(true);
    expect(await api.canTrack("advertising")).toBe(false);
    api.saveChoices({ analytics: "granted", advertising: "denied" });
    expect(await api.canTrack("advertising")).toBe(false);
    api.saveChoices({ advertising: "granted" });
    expect(await api.canTrack("advertising")).toBe(true);
  });
  it("não permite publicidade se a localização falhar", async () => {
    const api = await consent("BR", false);
    expect(await api.canTrack("advertising")).toBe(false);
  });
  it("GPC bloqueia mesmo sobre aceitação salva", async () => {
    const api = await consent("BR");
    api.saveChoices({ advertising: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    expect(await api.canTrack("advertising")).toBe(false);
    expect(await api.needsAnswer(["advertising"])).toBe(false);
    delete (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  });
});
