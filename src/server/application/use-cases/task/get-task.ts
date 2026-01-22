import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task } from "@/server/domain/entities/task";
import { TRPCError } from "@trpc/server";

export class GetTaskUseCase {
  constructor(private readonly taskRepository: ITaskRepository) {}

  async execute(id: string, userId: string): Promise<Task> {
    const task = await this.taskRepository.findById(id, userId);

    if (!task) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Task não encontrada",
      });
    }

    return task;
  }
}
