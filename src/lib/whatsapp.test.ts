import { describe, expect, it } from "vitest";
import { normalizeWhatsAppNumber, buildWhatsAppLink, formatWhatsAppDisplay } from "./whatsapp";

describe("normalizeWhatsAppNumber", () => {
  it("keeps digits only", () => {
    expect(normalizeWhatsAppNumber("+91 98765 43210")).toBe("919876543210");
  });

  it("rejects numbers that are too short or too long", () => {
    expect(normalizeWhatsAppNumber("12345")).toBeNull();
    expect(normalizeWhatsAppNumber("12345678901234567890")).toBeNull();
  });
});

describe("formatWhatsAppDisplay", () => {
  it("formats Indian numbers for display", () => {
    expect(formatWhatsAppDisplay("919876543210")).toBe("+91 98765 43210");
  });
});

describe("buildWhatsAppLink (unconfigured by default in tests)", () => {
  it("returns null rather than a broken link when no number is configured", () => {
    // In the default test environment VITE_WHATSAPP_NUMBER is not set.
    expect(buildWhatsAppLink()).toBeNull();
  });
});
