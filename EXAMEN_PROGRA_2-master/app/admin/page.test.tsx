import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import AdminDashboardPage from "./page";

describe("AdminDashboardPage", () => {
  it("renders the dashboard title and description", () => {
    render(<AdminDashboardPage />);
    expect(screen.getByText("My Properties")).toBeDefined();
    expect(screen.getByText("Manage your portfolio and track performance.")).toBeDefined();
  });

  it("renders the primary action buttons", () => {
    render(<AdminDashboardPage />);
    expect(screen.getByText("Filter")).toBeDefined();
    expect(screen.getByText("Add New Property")).toBeDefined();
  });

  it("renders pagination controls", () => {
    render(<AdminDashboardPage />);
    expect(screen.getByText("Previous")).toBeDefined();
    expect(screen.getByText("Next")).toBeDefined();
    // Use a more flexible matcher for text split by spans
    expect(screen.getByText((content) => content.includes("Showing") && content.includes("results"))).toBeDefined();
  });
});
