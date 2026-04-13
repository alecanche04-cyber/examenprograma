import { describe, it, expect, vi } from "vitest";

// Mocking the redirect logic
const getRedirectUrl = (callbackUrl: string | null) => {
  return callbackUrl || "/";
};

describe("Redirect Logic", () => {
  it("should redirect to callbackUrl if provided", () => {
    expect(getRedirectUrl("/dashboard")).toBe("/dashboard");
  });

  it("should default to root if no callbackUrl provided", () => {
    expect(getRedirectUrl(null)).toBe("/");
  });
});
