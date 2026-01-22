import { CreateTaskUseCase } from "@/server/application/use-cases/task/create-task";
import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task, CreateTaskInput } from "@/server/domain/entities/task";

describe("CreateTaskUseCase", () => {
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
    findById: jest.fn(),
    findAllByUser: jest.fn(),
    create: jest.fn().mockResolvedValue(mockTask),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create a task successfully", async () => {
    const useCase = new CreateTaskUseCase(mockRepository);
    const input: CreateTaskInput = {
      title: "Test Task",
      description: "Test description",
    };

    const result = await useCase.execute(input, "user-1");

    expect(mockRepository.create).toHaveBeenCalledWith(input, "user-1");
    expect(result).toEqual(mockTask);
  });

  it("should create a task without description", async () => {
    const useCase = new CreateTaskUseCase(mockRepository);
    const input: CreateTaskInput = {
      title: "Task without description",
    };

    await useCase.execute(input, "user-1");

    expect(mockRepository.create).toHaveBeenCalledWith(input, "user-1");
  });
});
