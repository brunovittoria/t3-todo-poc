import { UpdateTaskUseCase } from "@/server/application/use-cases/task/update-task";
import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task } from "@/server/domain/entities/task";
import { TRPCError } from "@trpc/server";

describe("UpdateTaskUseCase", () => {
  const mockTask: Task = {
    id: "123e4567-e89b-12d3-a456-426614174000",
    title: "Updated Task",
    description: "Updated description",
    completed: true,
    userId: "user-1",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepository: ITaskRepository = {
    findById: jest.fn(),
    findAllByUser: jest.fn(),
    create: jest.fn(),
    update: jest.fn().mockResolvedValue(mockTask),
    delete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should update a task successfully", async () => {
    const useCase = new UpdateTaskUseCase(mockRepository);
    const input = {
      id: "123e4567-e89b-12d3-a456-426614174000",
      title: "Updated Task",
      completed: true,
    };

    const result = await useCase.execute(input, "user-1");

    expect(mockRepository.update).toHaveBeenCalledWith(input, "user-1");
    expect(result).toEqual(mockTask);
  });

  it("should throw NOT_FOUND when task does not exist", async () => {
    const notFoundRepository: ITaskRepository = {
      ...mockRepository,
      update: jest.fn().mockResolvedValue(null),
    };

    const useCase = new UpdateTaskUseCase(notFoundRepository);
    const input = {
      id: "non-existent-id",
      title: "Updated Task",
    };

    await expect(useCase.execute(input, "user-1")).rejects.toThrow(TRPCError);
    await expect(useCase.execute(input, "user-1")).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });
});
