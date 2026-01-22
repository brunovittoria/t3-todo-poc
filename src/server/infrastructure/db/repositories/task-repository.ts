import { eq, and } from "drizzle-orm";
import { db } from "..";
import { tasks } from "../schema";
import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task, CreateTaskInput, UpdateTaskInput } from "@/server/domain/entities/task";

export class DrizzleTaskRepository implements ITaskRepository {
  async findById(id: string, userId: string): Promise<Task | null> {
    const result = await db
      .select()
      .from(tasks)
      .where(and(eq(tasks.id, id), eq(tasks.userId, userId)))
      .limit(1);

    if (result.length === 0) return null;

    return this.mapToEntity(result[0]);
  }

  async findAllByUser(userId: string): Promise<Task[]> {
    const result = await db
      .select()
      .from(tasks)
      .where(eq(tasks.userId, userId))
      .orderBy(tasks.createdAt);

    return result.map(this.mapToEntity);
  }

  async create(input: CreateTaskInput, userId: string): Promise<Task> {
    const id = crypto.randomUUID();
    const now = new Date();

    const [result] = await db
      .insert(tasks)
      .values({
        id,
        title: input.title,
        description: input.description || null,
        completed: false,
        userId,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    return this.mapToEntity(result);
  }

  async update(input: UpdateTaskInput, userId: string): Promise<Task | null> {
    // First check if task exists and belongs to user
    const existing = await this.findById(input.id, userId);
    if (!existing) return null;

    const now = new Date();
    const updateData: Partial<typeof tasks.$inferInsert> = {
      updatedAt: now,
    };

    if (input.title !== undefined) updateData.title = input.title;
    if (input.description !== undefined) updateData.description = input.description;
    if (input.completed !== undefined) updateData.completed = input.completed;

    const [result] = await db
      .update(tasks)
      .set(updateData)
      .where(and(eq(tasks.id, input.id), eq(tasks.userId, userId)))
      .returning();

    return this.mapToEntity(result);
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const result = await db
      .delete(tasks)
      .where(and(eq(tasks.id, id), eq(tasks.userId, userId)))
      .returning();

    return result.length > 0;
  }

  private mapToEntity(row: typeof tasks.$inferSelect): Task {
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      completed: row.completed,
      userId: row.userId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }
}

// Singleton instance
export const taskRepository = new DrizzleTaskRepository();
