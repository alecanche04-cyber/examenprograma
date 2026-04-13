import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import StatsOverview from "./StatsOverview";

describe("StatsOverview", () => {
  it("renders the three main stats cards", () => {
    render(<StatsOverview />);
    expect(screen.getByText("Total Listings")).toBeDefined();
    expect(screen.getByText("Active Properties")).toBeDefined();
    expect(screen.getByText("Pending Sale")).toBeDefined();
  });

  it("displays the correct stat values", () => {
    render(<StatsOverview />);
    expect(screen.getByText("24")).toBeDefined();
    expect(screen.getByText("18")).toBeDefined();
    expect(screen.getByText("4")).toBeDefined();
  });
});
