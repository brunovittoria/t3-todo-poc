import { z } from "zod";

// Zod schemas for validation
export const taskSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, "Título é obrigatório").max(255),
  description: z.string().nullable(),
  completed: z.boolean(),
  userId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createTaskSchema = z.object({
  title: z.string().min(1, "Título é obrigatório").max(255),
  description: z.string().optional(),
});

export const updateTaskSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, "Título é obrigatório").max(255).optional(),
  description: z.string().nullable().optional(),
  completed: z.boolean().optional(),
});

// TypeScript types derived from Zod
export type Task = z.infer<typeof taskSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
