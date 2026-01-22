import { ListTasksUseCase } from "@/server/application/use-cases/task/list-tasks";
import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task } from "@/server/domain/entities/task";

describe("ListTasksUseCase", () => {
  const mockTasks: Task[] = [
    {
      id: "123e4567-e89b-12d3-a456-426614174000",
      title: "Task 1",
      description: "Description 1",
      completed: false,
      userId: "user-1",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "123e4567-e89b-12d3-a456-426614174001",
      title: "Task 2",
      description: null,
      completed: true,
      userId: "user-1",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const mockRepository: ITaskRepository = {
    findById: jest.fn(),
    findAllByUser: jest.fn().mockResolvedValue(mockTasks),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should list all tasks for a user", async () => {
    const useCase = new ListTasksUseCase(mockRepository);

    const result = await useCase.execute("user-1");

    expect(mockRepository.findAllByUser).toHaveBeenCalledWith("user-1");
    expect(result).toEqual(mockTasks);
    expect(result).toHaveLength(2);
  });

  it("should return empty array when user has no tasks", async () => {
    const emptyRepository: ITaskRepository = {
      ...mockRepository,
      findAllByUser: jest.fn().mockResolvedValue([]),
    };

    const useCase = new ListTasksUseCase(emptyRepository);
    const result = await useCase.execute("user-1");

    expect(result).toEqual([]);
    expect(result).toHaveLength(0);
  });
});
