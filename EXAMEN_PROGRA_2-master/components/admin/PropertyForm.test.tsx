import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import PropertyForm from "./PropertyForm";

describe("PropertyForm", () => {
  const mockOnSubmit = vi.fn();

  it("renders the form fields including new fields", () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    expect(screen.getByLabelText(/Title/i)).toBeDefined();
    expect(screen.getByLabelText(/Price/i)).toBeDefined();
    expect(screen.getByLabelText(/Location/i)).toBeDefined();
    expect(screen.getByLabelText(/Address/i)).toBeDefined();
    expect(screen.getByLabelText(/Description/i)).toBeDefined();
    expect(screen.getByLabelText(/Property Type/i)).toBeDefined();
    expect(screen.getByLabelText(/Listing Status/i)).toBeDefined();
  });

  it("calls onSubmit with the form data when valid", async () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    
    fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "New Villa Luxury" } });
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: "1500000" } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: "Malibu" } });
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: "123 Beach Road" } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "A very long description that is at least 10 characters." } });
    
    const submitButton = screen.getByRole("button", { name: /Save/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });

    const submittedData = mockOnSubmit.mock.calls[0][0];
    expect(submittedData.title).toBe("New Villa Luxury");
    expect(submittedData.price).toBe(1500000);
  });

  it("shows validation errors for invalid input", async () => {
    render(<PropertyForm onSubmit={mockOnSubmit} />);
    
    const submitButton = screen.getByRole("button", { name: /Save/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Title must be at least 2 characters/i)).toBeDefined();
    });
  });
});
