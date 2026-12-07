import { afterEach, describe, expect, it, vi } from "vitest";
import { buildCheckoutUrl, scheduleCheckout } from "../lib/checkout";
import { CHECKOUT_URL, hasPixelId } from "../lib/checkout-config";

afterEach(() => vi.useRealTimers());
describe("Checkout Cakto", () => {
  it("usa o link puro sem parâmetros", () => {
    expect(buildCheckoutUrl("")).toBe("https://pay.cakto.com.br/nccr29o_1426185");
    expect(buildCheckoutUrl("?")).toBe(CHECKOUT_URL);
  });
  it("repassa todos os parâmetros, inclusive desconhecidos, repetidos e caracteres especiais", () => {
    const input =
      "?utm_source=meta&utm_medium=cpc&utm_campaign=5x2&utm_content=video&utm_term=gestor&fbclid=abc&src=feed&sck=campanha&extra=a%2Bb+%26+%C3%A7&extra=segundo&vazio=";
    expect([...new URL(buildCheckoutUrl(input)).searchParams]).toEqual([
      ...new URLSearchParams(input),
    ]);
  });
  it("mantém parâmetros existentes no checkout sem perder valores que colidem", () => {
    const url = new URL(
      buildCheckoutUrl("?src=novo&custom=sim", `${CHECKOUT_URL}?src=original&keep=1#oferta`),
    );
    expect(url.searchParams.getAll("src")).toEqual(["original", "novo"]);
    expect(url.searchParams.get("keep")).toBe("1");
    expect(url.searchParams.get("custom")).toBe("sim");
    expect(url.hash).toBe("#oferta");
  });
  it("inicia o evento antes de navegar e aguarda exatamente 150 ms", () => {
    vi.useFakeTimers();
    const actions: string[] = [];
    const navigate = vi.fn((url: string) => actions.push(url));
    scheduleCheckout("?src=teste", () => actions.push("InitiateCheckout"), navigate);
    expect(actions).toEqual(["InitiateCheckout"]);
    vi.advanceTimersByTime(149);
    expect(navigate).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(actions).toEqual(["InitiateCheckout", `${CHECKOUT_URL}?src=teste`]);
  });
  it("não impede a compra se o pixel falhar", () => {
    vi.useFakeTimers();
    const navigate = vi.fn();
    expect(() =>
      scheduleCheckout(
        "",
        () => {
          throw new Error("pixel bloqueado");
        },
        navigate,
      ),
    ).toThrow();
    vi.advanceTimersByTime(150);
    expect(navigate).toHaveBeenCalledWith(CHECKOUT_URL);
  });
  it("não considera vazio, espaços ou o texto de orientação um ID real", () => {
    expect(hasPixelId("")).toBe(false);
    expect(hasPixelId("   ")).toBe(false);
    expect(hasPixelId("COLE_O_ID_AQUI")).toBe(false);
    expect(hasPixelId(" 123456789 ")).toBe(true);
  });
});
