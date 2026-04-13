import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import PropertyManagementTable from "./PropertyManagementTable";
import { mockProperties } from "@/lib/mock-data";

describe("PropertyManagementTable", () => {
  it("renders the table headers", () => {
    render(<PropertyManagementTable properties={mockProperties} />);
    expect(screen.getByText("PROPERTY DETAILS")).toBeDefined();
    expect(screen.getByText("PRICE")).toBeDefined();
    expect(screen.getByText("STATUS")).toBeDefined();
    expect(screen.getByText("ACTIONS")).toBeDefined();
  });

  it("renders property details correctly", () => {
    render(<PropertyManagementTable properties={mockProperties} />);
    const property = mockProperties[0];
    expect(screen.getByText(property.title)).toBeDefined();
    expect(screen.getByText(property.location)).toBeDefined();
    expect(screen.getByText(`${property.bedrooms} Beds`)).toBeDefined();
  });

  it("renders the status badges", () => {
    render(<PropertyManagementTable properties={mockProperties} />);
    // Check for "Exclusive" or "New Arrival" instead of generic "Active"
    expect(screen.getAllByText("Exclusive")).toBeDefined();
  });
});
