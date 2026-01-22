import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task } from "@/server/domain/entities/task";

export class ListTasksUseCase {
  constructor(private readonly taskRepository: ITaskRepository) {}

  async execute(userId: string): Promise<Task[]> {
    return this.taskRepository.findAllByUser(userId);
  }
}
