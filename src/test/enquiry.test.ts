import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry-validation";

const valid = { fullName: "Tadiwa Moyo", email: "tadiwa@example.com", organisation: "Example Organisation", phone: "", service: "IMI Design", subject: "Logo and identity", message: "We need a new visual identity for our organisation.", consent: true, website: "" };

describe("contact enquiry rules", () => {
  it("requires explicit privacy consent", () => {
    const result = enquirySchema.safeParse({ ...valid, consent: false });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues[0].path).toEqual(["consent"]);
  });
  it("accepts the six approved service routes only", () => {
    expect(enquirySchema.safeParse({ ...valid, service: "Physical printing" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, service: "Partnerships" }).success).toBe(true);
  });
  it("rejects messages longer than 3000 characters", () => {
    expect(enquirySchema.safeParse({ ...valid, message: "a".repeat(3001) }).success).toBe(false);
  });
});
