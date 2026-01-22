import { GetTaskUseCase } from "@/server/application/use-cases/task/get-task";
import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task } from "@/server/domain/entities/task";
import { TRPCError } from "@trpc/server";

describe("GetTaskUseCase", () => {
  const mockTask: Task = {
    id: "123e4567-e89b-12d3-a456-426614174000",
    title: "Test Task",
    description: "Test description",
    completed: false,
    userId: "user-1",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepository: ITaskRepository = {
    findById: jest.fn().mockResolvedValue(mockTask),
    findAllByUser: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should get a task by id", async () => {
    const useCase = new GetTaskUseCase(mockRepository);

    const result = await useCase.execute(
      "123e4567-e89b-12d3-a456-426614174000",
      "user-1"
    );

    expect(mockRepository.findById).toHaveBeenCalledWith(
      "123e4567-e89b-12d3-a456-426614174000",
      "user-1"
    );
    expect(result).toEqual(mockTask);
  });

  it("should throw NOT_FOUND when task does not exist", async () => {
    const notFoundRepository: ITaskRepository = {
      ...mockRepository,
      findById: jest.fn().mockResolvedValue(null),
    };

    const useCase = new GetTaskUseCase(notFoundRepository);

    await expect(
      useCase.execute("non-existent-id", "user-1")
    ).rejects.toThrow(TRPCError);

    await expect(
      useCase.execute("non-existent-id", "user-1")
    ).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });

  it("should not return task from another user", async () => {
    const notFoundRepository: ITaskRepository = {
      ...mockRepository,
      findById: jest.fn().mockResolvedValue(null),
    };

    const useCase = new GetTaskUseCase(notFoundRepository);

    // Task exists but belongs to different user
    await expect(
      useCase.execute("123e4567-e89b-12d3-a456-426614174000", "other-user")
    ).rejects.toThrow(TRPCError);
  });
});
