import { describe, expect, it } from "vitest";
import { buildSubmission, resolveCategoryLabel, resolvePackageLabel } from "./inquiry-service";
import type { InquiryFormValues } from "./validation";

const values: InquiryFormValues = {
  fullName: "  Priya Sharma  ",
  mobile: "+91 98765 43210",
  email: " priya@example.com ",
  categoryId: "voice-process",
  location: "Mumbai",
  experience: "1-3",
  packageId: "premium",
  message: "Prefer night shifts.",
  consent: true,
};

describe("buildSubmission", () => {
  it("builds a flat, sanitised payload for the form provider", () => {
    const built = buildSubmission(values, {
      reference: "BPO-261214-TEST",
      now: new Date("2026-12-14T10:00:00.000Z"),
    });

    expect(built.reference).toBe("BPO-261214-TEST");
    expect(built.fields.full_name).toBe("Priya Sharma");
    expect(built.fields.mobile).toBe("+919876543210");
    expect(built.fields.email).toBe("priya@example.com");
    expect(built.fields.job_category).toBe("Voice Process");
    expect(built.fields.experience_level).toBe("1–3 years");
    expect(built.fields.selected_package).toBe("Premium");
    expect(built.fields.consent).toMatch(/Yes/);
    expect(built.fields.submitted_at).toBe("2026-12-14T10:00:00.000Z");
  });

  it("includes a readable plain-text summary for email providers", () => {
    const built = buildSubmission(values, { reference: "BPO-261214-TEST" });
    expect(built.text).toContain("New candidate inquiry — BPO-261214-TEST");
    expect(built.text).toContain("Preferred job category: Voice Process");
    expect(built.text).toContain("Prefer night shifts.");
    expect(built.emailSubject).toContain("Voice Process");
    expect(built.emailSubject).toContain("Premium");
  });

  it("uses an em dash when no message was provided", () => {
    const built = buildSubmission({ ...values, message: "   " });
    expect(built.fields.message).toBe("—");
  });

  it("includes no personal data in the reference or URL-facing fields", () => {
    const built = buildSubmission(values);
    const urlFacing = `${built.reference}${built.fields.source}${built.emailSubject}`;
    expect(urlFacing).not.toContain("Priya");
    expect(urlFacing).not.toContain("98765");
  });
});

describe("label resolvers", () => {
  it("resolves category, package and unsure labels", () => {
    expect(resolveCategoryLabel("customer-support")).toBe("Customer Support");
    expect(resolveCategoryLabel("not-sure")).toContain("Not sure yet");
    expect(resolvePackageLabel("basic")).toBe("Basic");
    expect(resolveCategoryLabel("unknown-id")).toBe("unknown-id");
  });
});
