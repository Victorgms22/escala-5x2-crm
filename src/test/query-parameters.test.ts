import { describe, expect, it } from "vitest";
import { parseCampaignSearch, stringifyCampaignSearch } from "../lib/query-parameters";
describe("Parâmetros durante a navegação interna", () => {
  it("não converte valores repetidos, zeros iniciais, booleanos ou texto JSON", () => {
    const input = "?extra=a%2Bb&extra=segundo&id=00123&value=true&json=%7B%22a%22%3A1%7D&vazio=";
    const decoded = parseCampaignSearch(input);
    expect(decoded["id"]).toBe("00123");
    expect(decoded["extra"]).toEqual(["a+b", "segundo"]);
    expect([...new URLSearchParams(stringifyCampaignSearch(decoded))]).toEqual([
      ...new URLSearchParams(input),
    ]);
  });
  it("conserva chaves incomuns sem modificar o protótipo", () => {
    const input = "?__proto__=teste&constructor=outro";
    expect([...new URLSearchParams(stringifyCampaignSearch(parseCampaignSearch(input)))]).toEqual([
      ...new URLSearchParams(input),
    ]);
  });
  it("não adiciona interrogação sem parâmetros", () => {
    expect(stringifyCampaignSearch(parseCampaignSearch(""))).toBe("");
  });
});
