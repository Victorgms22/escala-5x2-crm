// Replace only this value with the real numeric ID to enable Meta Pixel.
export const META_PIXEL_ID = "4659575360943223";
export const CHECKOUT_URL = "https://pay.cakto.com.br/nccr29o_1426185";
export const CHECKOUT_DELAY_MS = 150;
export const CONTENT = { content_name: "Escala 5x2", value: 27.9, currency: "BRL" };

export function hasPixelId(id: string): boolean {
  return /^\d+$/.test(id.trim());
}
