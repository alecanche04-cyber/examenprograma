import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import LoginPage from "./page";

describe("LoginPage", () => {
  it("renders the welcome message", () => {
    render(<LoginPage />);
    expect(screen.getByText("Welcome to LuxeEstate")).toBeDefined();
    expect(screen.getByText("Unlock exclusive properties worldwide.")).toBeDefined();
  });

  it("renders the social login buttons", () => {
    render(<LoginPage />);
    expect(screen.getByRole("button", { name: /Continue with Google/i })).toBeDefined();
    expect(screen.getByRole("button", { name: /Continue with GitHub/i })).toBeDefined();
  });

  it("renders the sign up link", () => {
    render(<LoginPage />);
    expect(screen.getByText(/Don't have an account?/i)).toBeDefined();
    expect(screen.getByText(/Sign up/i)).toBeDefined();
  });

  it("renders the footer links", () => {
    render(<LoginPage />);
    expect(screen.getByText("Privacy Policy")).toBeDefined();
    expect(screen.getByText("Terms of Service")).toBeDefined();
    expect(screen.getByText("Help Center")).toBeDefined();
  });
});
