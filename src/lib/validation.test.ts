import { describe, expect, it } from "vitest";
import {
  formatMobileDisplay,
  hasErrors,
  isValidEmail,
  isValidIndianMobile,
  normalizeIndianMobile,
  validateInquiry,
  type InquiryFormValues,
} from "./validation";

const validValues: InquiryFormValues = {
  fullName: "Priya Sharma",
  mobile: "9876543210",
  email: "priya@example.com",
  categoryId: "customer-support",
  location: "Mumbai",
  experience: "fresher",
  packageId: "pro",
  message: "",
  consent: true,
};

describe("normalizeIndianMobile", () => {
  it("strips formatting characters", () => {
    expect(normalizeIndianMobile("98765 43210")).toBe("9876543210");
    expect(normalizeIndianMobile("+91 98765-43210")).toBe("9876543210");
  });

  it("strips a leading country code or trunk zero", () => {
    expect(normalizeIndianMobile("919876543210")).toBe("9876543210");
    expect(normalizeIndianMobile("09876543210")).toBe("9876543210");
  });
});

describe("isValidIndianMobile", () => {
  it("accepts 10-digit numbers starting with 6–9", () => {
    expect(isValidIndianMobile("9876543210")).toBe(true);
    expect(isValidIndianMobile("6123456789")).toBe(true);
    expect(isValidIndianMobile("+91 91234 56789")).toBe(true);
  });

  it("rejects short, long or wrongly-prefixed numbers", () => {
    expect(isValidIndianMobile("12345")).toBe(false);
    expect(isValidIndianMobile("1234567890")).toBe(false);
    expect(isValidIndianMobile("987654321012")).toBe(false);
    expect(isValidIndianMobile("abcdefghij")).toBe(false);
  });
});

describe("isValidEmail", () => {
  it("accepts typical addresses", () => {
    expect(isValidEmail("priya@example.com")).toBe(true);
    expect(isValidEmail("a.b+tag@sub.example.co.in")).toBe(true);
  });

  it("rejects malformed addresses", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail("priya@")).toBe(false);
    expect(isValidEmail("priya@example")).toBe(false);
  });
});

describe("validateInquiry", () => {
  it("returns no errors for a fully valid form", () => {
    expect(hasErrors(validateInquiry(validValues))).toBe(false);
  });

  it("flags every required field when the form is empty", () => {
    const errors = validateInquiry({
      fullName: "",
      mobile: "",
      email: "",
      categoryId: "",
      location: "",
      experience: "",
      packageId: "",
      message: "",
      consent: false,
    });
    expect(Object.keys(errors)).toEqual(
      expect.arrayContaining([
        "fullName",
        "mobile",
        "email",
        "categoryId",
        "location",
        "experience",
        "packageId",
        "consent",
      ]),
    );
  });

  it("accepts the 'not sure yet' category option", () => {
    const errors = validateInquiry({ ...validValues, categoryId: "not-sure" });
    expect(errors.categoryId).toBeUndefined();
  });

  it("rejects unknown category and package ids (tampered URL prefill)", () => {
    const errors = validateInquiry({ ...validValues, categoryId: "made-up", packageId: "gold" });
    expect(errors.categoryId).toBeDefined();
    expect(errors.packageId).toBeDefined();
  });

  it("requires a valid email and Indian mobile", () => {
    const errors = validateInquiry({ ...validValues, email: "bad", mobile: "123" });
    expect(errors.email).toMatch(/valid email/i);
    expect(errors.mobile).toMatch(/10-digit Indian mobile/i);
  });
});

describe("formatMobileDisplay", () => {
  it("formats into 5+5 digit groups", () => {
    expect(formatMobileDisplay("9876543210")).toBe("98765 43210");
    expect(formatMobileDisplay("+91 98765 43210")).toBe("98765 43210");
  });
});
