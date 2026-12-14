import { describe, expect, it } from "vitest";
import { buildPath, createReferenceId, currentYear } from "./utils";
import { isValidEmail } from "./validation";

describe("buildPath", () => {
  it("adds encoded query params, skipping empty values", () => {
    expect(buildPath("/inquiry", { category: "voice process", package: "pro", empty: "" })).toBe(
      "/inquiry?category=voice+process&package=pro",
    );
  });

  it("returns the bare path when no params are given", () => {
    expect(buildPath("/packages", {})).toBe("/packages");
  });

  it("appends hashes", () => {
    expect(buildPath("/packages", { package: "basic" }, "compare")).toBe(
      "/packages?package=basic#compare",
    );
  });
});

describe("createReferenceId", () => {
  it("matches the BPO-YYMMDD-XXXX pattern and contains no personal data", () => {
    const ref = createReferenceId(new Date(2026, 11, 14));
    expect(ref).toMatch(/^BPO-261214-[A-Z0-9]{4}$/);
  });
});

describe("currentYear", () => {
  it("returns the calendar year of the given date", () => {
    expect(currentYear(new Date(2026, 0, 1))).toBe(2026);
  });
});

describe("email sanity (re-exported helper)", () => {
  it("matches the validator used by the inquiry form", () => {
    expect(isValidEmail("hello@bpo.example")).toBe(true);
    expect(isValidEmail("hello@bpo")).toBe(false);
  });
});
