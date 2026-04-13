import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import React from "react";
import EditPropertyPage from "./page";

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
  usePathname: () => "/admin/properties/1/edit",
  useParams: () => ({ id: "1" }),
}));

describe("EditPropertyPage", () => {
  it("renders the breadcrumbs and title", () => {
    render(<EditPropertyPage />);
    expect(screen.getByText("Admin")).toBeDefined();
    expect(screen.getByText("Properties")).toBeDefined();
    expect(screen.getByText("Edit")).toBeDefined();
    expect(screen.getByText("Edit Property")).toBeDefined();
  });
});
