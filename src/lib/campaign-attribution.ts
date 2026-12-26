import { z } from "zod";

const campaignValue = z.string().trim().max(80).regex(/^[a-zA-Z0-9 _.-]*$/);
export const attributionSchema = z.object({
  utm_source: campaignValue.optional(),
  utm_medium: campaignValue.optional(),
  utm_campaign: campaignValue.optional(),
  utm_content: campaignValue.optional(),
});

export type Attribution = z.infer<typeof attributionSchema>;

export function readAttribution(values: Record<string, string | string[] | undefined>): Attribution {
  const result: Attribution = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const) {
    const value = values[key];
    const parsed = campaignValue.safeParse(typeof value === "string" ? value : "");
    if (parsed.success && parsed.data) result[key] = parsed.data;
  }
  return result;
}

export function enquiryWithAttribution(description: string, attribution?: Attribution): string {
  const entries = Object.entries(attribution ?? {}).filter(([, value]) => Boolean(value));
  return entries.length ? `${description}\n\nCampaign attribution\n${entries.map(([key, value]) => `${key}: ${value}`).join("\n")}` : description;
}
