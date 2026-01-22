import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task, UpdateTaskInput } from "@/server/domain/entities/task";
import { TRPCError } from "@trpc/server";

export class UpdateTaskUseCase {
  constructor(private readonly taskRepository: ITaskRepository) {}

  async execute(input: UpdateTaskInput, userId: string): Promise<Task> {
    const task = await this.taskRepository.update(input, userId);

    if (!task) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Task não encontrada ou você não tem permissão para editá-la",
      });
    }

    return task;
  }
}
