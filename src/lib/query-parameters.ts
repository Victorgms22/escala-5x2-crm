/** Campaign values are opaque strings, not JSON: preserve repeated keys and leading zeros. */
export function parseCampaignSearch(search: string): Record<string, string | string[]> {
  const result: Record<string, string | string[]> = Object.create(null);
  new URLSearchParams(search).forEach((value, key) => {
    const previous = result[key];
    result[key] =
      previous === undefined
        ? value
        : Array.isArray(previous)
          ? [...previous, value]
          : [previous, value];
  });
  return result;
}

export function stringifyCampaignSearch(search: Record<string, unknown>): string {
  const parameters = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (value === undefined) continue;
    for (const item of Array.isArray(value) ? value : [value]) {
      parameters.append(key, String(item));
    }
  }
  const encoded = parameters.toString();
  return encoded ? `?${encoded}` : "";
}
