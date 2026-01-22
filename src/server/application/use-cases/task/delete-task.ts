import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import { TRPCError } from "@trpc/server";

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: ITaskRepository) {}

  async execute(id: string, userId: string): Promise<void> {
    const deleted = await this.taskRepository.delete(id, userId);

    if (!deleted) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Task não encontrada ou você não tem permissão para excluí-la",
      });
    }
  }
}
