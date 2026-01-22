import type { Task, CreateTaskInput, UpdateTaskInput } from "../entities/task";

export interface ITaskRepository {
  findById(id: string, userId: string): Promise<Task | null>;
  findAllByUser(userId: string): Promise<Task[]>;
  create(input: CreateTaskInput, userId: string): Promise<Task>;
  update(input: UpdateTaskInput, userId: string): Promise<Task | null>;
  delete(id: string, userId: string): Promise<boolean>;
}
