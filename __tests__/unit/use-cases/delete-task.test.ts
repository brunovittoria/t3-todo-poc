import { DeleteTaskUseCase } from "@/server/application/use-cases/task/delete-task";
import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import { TRPCError } from "@trpc/server";

describe("DeleteTaskUseCase", () => {
  const mockRepository: ITaskRepository = {
    findById: jest.fn(),
    findAllByUser: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn().mockResolvedValue(true),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should delete a task successfully", async () => {
    const useCase = new DeleteTaskUseCase(mockRepository);

    await expect(
      useCase.execute("123e4567-e89b-12d3-a456-426614174000", "user-1")
    ).resolves.not.toThrow();

    expect(mockRepository.delete).toHaveBeenCalledWith(
      "123e4567-e89b-12d3-a456-426614174000",
      "user-1"
    );
  });

  it("should throw NOT_FOUND when task does not exist", async () => {
    const notFoundRepository: ITaskRepository = {
      ...mockRepository,
      delete: jest.fn().mockResolvedValue(false),
    };

    const useCase = new DeleteTaskUseCase(notFoundRepository);

    await expect(
      useCase.execute("non-existent-id", "user-1")
    ).rejects.toThrow(TRPCError);
    
    await expect(
      useCase.execute("non-existent-id", "user-1")
    ).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });
});
