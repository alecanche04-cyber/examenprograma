import { describe, it, expect, vi } from "vitest";

// Mocking the user mapping logic that Auth.js would perform
const mapProviderProfileToUser = (profile: any) => {
  return {
    name: profile.name || profile.login, // GitHub uses login if name is null
    email: profile.email,
    image: profile.avatar_url || profile.picture,
  };
};

describe("User Data Mapping", () => {
  it("should map Google profile correctly", () => {
    const googleProfile = {
      name: "John Doe",
      email: "john@example.com",
      picture: "https://example.com/photo.jpg",
    };
    const user = mapProviderProfileToUser(googleProfile);
    expect(user.name).toBe("John Doe");
    expect(user.email).toBe("john@example.com");
    expect(user.image).toBe("https://example.com/photo.jpg");
  });

  it("should map GitHub profile correctly", () => {
    const githubProfile = {
      login: "johndoe",
      name: "John GitHub",
      email: "john@github.com",
      avatar_url: "https://github.com/photo.jpg",
    };
    const user = mapProviderProfileToUser(githubProfile);
    expect(user.name).toBe("John GitHub");
    expect(user.email).toBe("john@github.com");
    expect(user.image).toBe("https://github.com/photo.jpg");
  });
});
