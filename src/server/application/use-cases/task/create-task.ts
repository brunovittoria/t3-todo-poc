import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task, CreateTaskInput } from "@/server/domain/entities/task";

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: ITaskRepository) {}

  async execute(input: CreateTaskInput, userId: string): Promise<Task> {
    return this.taskRepository.create(input, userId);
  }
}
