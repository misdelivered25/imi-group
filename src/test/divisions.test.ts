import { describe, expect, it } from "vitest";
import { divisionBySlug } from "@/data/divisions";

describe("division service boundaries", () => {
  it("offers print-ready artwork but not physical printing or merchandise production", () => {
    const design = divisionBySlug("design")!;
    expect(design.services).toContain("Print-ready graphic artwork");
    const prohibited = /DTF|sublimation|merchandise production|physical printing|packaging production/i;
    expect(design.services.some((service) => prohibited.test(service))).toBe(false);
  });
  it("keeps media production and marketing in IMI Media", () => {
    expect(divisionBySlug("media")!.services).toContain("Social media management");
    expect(divisionBySlug("technologies")!.services).not.toContain("Social media management");
  });
});
