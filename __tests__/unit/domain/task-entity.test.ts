import { createTaskSchema, updateTaskSchema, taskSchema } from "@/server/domain/entities/task";

describe("Task Entity Schemas", () => {
  describe("createTaskSchema", () => {
    it("should validate a valid task input", () => {
      const input = {
        title: "Valid Task",
        description: "A description",
      };

      const result = createTaskSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate task without description", () => {
      const input = {
        title: "Task without description",
      };

      const result = createTaskSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject empty title", () => {
      const input = {
        title: "",
      };

      const result = createTaskSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject title exceeding max length", () => {
      const input = {
        title: "a".repeat(256),
      };

      const result = createTaskSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("updateTaskSchema", () => {
    it("should validate partial updates", () => {
      const input = {
        id: "123e4567-e89b-12d3-a456-426614174000",
        completed: true,
      };

      const result = updateTaskSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject invalid UUID", () => {
      const input = {
        id: "invalid-uuid",
        title: "Updated",
      };

      const result = updateTaskSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("taskSchema", () => {
    it("should validate complete task object", () => {
      const task = {
        id: "123e4567-e89b-12d3-a456-426614174000",
        title: "Complete Task",
        description: "Description",
        completed: false,
        userId: "user-1",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = taskSchema.safeParse(task);
      expect(result.success).toBe(true);
    });

    it("should allow null description", () => {
      const task = {
        id: "123e4567-e89b-12d3-a456-426614174000",
        title: "Task",
        description: null,
        completed: false,
        userId: "user-1",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = taskSchema.safeParse(task);
      expect(result.success).toBe(true);
    });
  });
});
