import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import AdminLayout from "./layout";

describe("AdminLayout", () => {
  it("renders the navigation links", () => {
    render(
      <AdminLayout>
        <div>Test Content</div>
      </AdminLayout>
    );
    expect(screen.getByText("Dashboard")).toBeDefined();
    expect(screen.getByText("Listings")).toBeDefined();
    expect(screen.getByText("Tenants")).toBeDefined();
    expect(screen.getByText("Finance")).toBeDefined();
  });

  it("renders children content", () => {
    render(
      <AdminLayout>
        <div>Test Content</div>
      </AdminLayout>
    );
    expect(screen.getByText("Test Content")).toBeDefined();
  });
});
