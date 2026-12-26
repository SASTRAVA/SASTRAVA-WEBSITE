import { describe, expect, it } from "vitest";
import { attributionSchema, enquiryWithAttribution, readAttribution } from "./campaign-attribution";

describe("campaign attribution", () => {
  it("keeps supported campaign labels and discards unsafe or repeated values", () => {
    expect(readAttribution({ utm_source: "linkedin", utm_campaign: "local growth", utm_content: ["a", "b"], utm_medium: "<script>" })).toEqual({ utm_source: "linkedin", utm_campaign: "local growth" });
  });
  it("validates submitted labels and preserves them in the enquiry", () => {
    expect(attributionSchema.safeParse({ utm_source: "x".repeat(81) }).success).toBe(false);
    expect(enquiryWithAttribution("Project enquiry", { utm_source: "instagram" })).toContain("utm_source: instagram");
    expect(enquiryWithAttribution("Project enquiry")).toBe("Project enquiry");
  });
});
