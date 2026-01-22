import { CreateTaskUseCase } from "@/server/application/use-cases/task/create-task";
import { ListTasksUseCase } from "@/server/application/use-cases/task/list-tasks";
import { UpdateTaskUseCase } from "@/server/application/use-cases/task/update-task";
import { DeleteTaskUseCase } from "@/server/application/use-cases/task/delete-task";
import type { ITaskRepository } from "@/server/domain/repositories/task-repository";
import type { Task, CreateTaskInput, UpdateTaskInput } from "@/server/domain/entities/task";

// In-memory repository for integration testing
class InMemoryTaskRepository implements ITaskRepository {
  private tasks: Task[] = [];

  async findById(id: string, userId: string): Promise<Task | null> {
    return this.tasks.find((t) => t.id === id && t.userId === userId) || null;
  }

  async findAllByUser(userId: string): Promise<Task[]> {
    return this.tasks.filter((t) => t.userId === userId);
  }

  async create(input: CreateTaskInput, userId: string): Promise<Task> {
    const task: Task = {
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description || null,
      completed: false,
      userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.tasks.push(task);
    return task;
  }

  async update(input: UpdateTaskInput, userId: string): Promise<Task | null> {
    const index = this.tasks.findIndex(
      (t) => t.id === input.id && t.userId === userId
    );
    if (index === -1) return null;

    const task = this.tasks[index];
    const updatedTask: Task = {
      ...task,
      title: input.title ?? task.title,
      description: input.description !== undefined ? input.description : task.description,
      completed: input.completed ?? task.completed,
      updatedAt: new Date(),
    };
    this.tasks[index] = updatedTask;
    return updatedTask;
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const index = this.tasks.findIndex(
      (t) => t.id === id && t.userId === userId
    );
    if (index === -1) return false;
    this.tasks.splice(index, 1);
    return true;
  }

  // Helper for testing
  clear() {
    this.tasks = [];
  }
}

describe("Task Workflow Integration", () => {
  const repository = new InMemoryTaskRepository();
  const createTaskUseCase = new CreateTaskUseCase(repository);
  const listTasksUseCase = new ListTasksUseCase(repository);
  const updateTaskUseCase = new UpdateTaskUseCase(repository);
  const deleteTaskUseCase = new DeleteTaskUseCase(repository);

  const userId = "user-123";

  beforeEach(() => {
    repository.clear();
  });

  it("should complete full CRUD workflow", async () => {
    // 1. Create a task
    const createdTask = await createTaskUseCase.execute(
      { title: "My Task", description: "Description" },
      userId
    );

    expect(createdTask.title).toBe("My Task");
    expect(createdTask.completed).toBe(false);

    // 2. List tasks - should have 1
    let tasks = await listTasksUseCase.execute(userId);
    expect(tasks).toHaveLength(1);

    // 3. Update the task
    const updatedTask = await updateTaskUseCase.execute(
      { id: createdTask.id, title: "Updated Task", completed: true },
      userId
    );

    expect(updatedTask?.title).toBe("Updated Task");
    expect(updatedTask?.completed).toBe(true);

    // 4. Delete the task
    await deleteTaskUseCase.execute(createdTask.id, userId);

    // 5. List tasks - should be empty
    tasks = await listTasksUseCase.execute(userId);
    expect(tasks).toHaveLength(0);
  });

  it("should isolate tasks between users", async () => {
    const user1 = "user-1";
    const user2 = "user-2";

    // User 1 creates a task
    await createTaskUseCase.execute({ title: "User 1 Task" }, user1);

    // User 2 creates a task
    await createTaskUseCase.execute({ title: "User 2 Task" }, user2);

    // Each user should only see their own tasks
    const user1Tasks = await listTasksUseCase.execute(user1);
    const user2Tasks = await listTasksUseCase.execute(user2);

    expect(user1Tasks).toHaveLength(1);
    expect(user1Tasks[0].title).toBe("User 1 Task");

    expect(user2Tasks).toHaveLength(1);
    expect(user2Tasks[0].title).toBe("User 2 Task");
  });

  it("should handle multiple tasks", async () => {
    // Create 5 tasks
    for (let i = 1; i <= 5; i++) {
      await createTaskUseCase.execute({ title: `Task ${i}` }, userId);
    }

    const tasks = await listTasksUseCase.execute(userId);
    expect(tasks).toHaveLength(5);
  });

  it("should update only specified fields", async () => {
    const task = await createTaskUseCase.execute(
      { title: "Original", description: "Original Desc" },
      userId
    );

    // Update only title
    const updated = await updateTaskUseCase.execute(
      { id: task.id, title: "New Title" },
      userId
    );

    expect(updated?.title).toBe("New Title");
    expect(updated?.description).toBe("Original Desc"); // Should remain unchanged
    expect(updated?.completed).toBe(false); // Should remain unchanged
  });
});
