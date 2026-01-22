import { userSchema } from "@/server/domain/entities/user";

describe("User Entity Schema", () => {
  it("should validate a complete user object", () => {
    const user = {
      id: "user-123",
      name: "John Doe",
      email: "john@example.com",
      emailVerified: true,
      image: "https://example.com/avatar.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = userSchema.safeParse(user);
    expect(result.success).toBe(true);
  });

  it("should validate user with null optional fields", () => {
    const user = {
      id: "user-123",
      name: "John Doe",
      email: "john@example.com",
      emailVerified: null,
      image: null,
      createdAt: null,
      updatedAt: null,
    };

    const result = userSchema.safeParse(user);
    expect(result.success).toBe(true);
  });

  it("should reject invalid email", () => {
    const user = {
      id: "user-123",
      name: "John Doe",
      email: "invalid-email",
      emailVerified: null,
      image: null,
      createdAt: null,
      updatedAt: null,
    };

    const result = userSchema.safeParse(user);
    expect(result.success).toBe(false);
  });

  it("should reject missing required fields", () => {
    const user = {
      id: "user-123",
      // missing name and email
    };

    const result = userSchema.safeParse(user);
    expect(result.success).toBe(false);
  });
});
