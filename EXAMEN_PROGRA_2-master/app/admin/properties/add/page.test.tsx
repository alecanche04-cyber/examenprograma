import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import React from "react";

// Since the page file doesn't exist yet, we'll try to import and catch the error.
// TDD says we should have a failing test. 
// A compilation error or missing import error is a "fail".
// But we'll try to write it in a way that vitest can run it.
import AddPropertyPage from "./page";

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
  usePathname: () => "/admin/properties/add",
}));

describe("AddPropertyPage", () => {
  it("renders the breadcrumbs and title", () => {
    render(<AddPropertyPage />);
    expect(screen.getByText("Admin")).toBeDefined();
    expect(screen.getByText("Properties")).toBeDefined();
    expect(screen.getByText("Add New")).toBeDefined();
    expect(screen.getByText("Add New Property")).toBeDefined();
  });
});
