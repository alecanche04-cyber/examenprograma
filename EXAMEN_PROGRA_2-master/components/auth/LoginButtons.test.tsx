import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { LoginButtons } from "./LoginButtons";

// Mock Supabase client
vi.mock("@/lib/supabase/client", () => ({
  supabase: {
    auth: {
      signInWithOAuth: vi.fn(),
    },
  },
}));

describe("LoginButtons", () => {
  it("renders both social login buttons", () => {
    render(<LoginButtons />);
    expect(screen.getByText(/Continue with Google/i)).toBeDefined();
    expect(screen.getByText(/Continue with GitHub/i)).toBeDefined();
  });
});
