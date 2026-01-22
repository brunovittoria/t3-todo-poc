import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";
import { createTaskSchema, updateTaskSchema } from "@/server/domain/entities/task";
import { taskRepository } from "@/server/infrastructure/db/repositories";
import {
  CreateTaskUseCase,
  ListTasksUseCase,
  UpdateTaskUseCase,
  DeleteTaskUseCase,
  GetTaskUseCase,
} from "@/server/application/use-cases";

// Instantiate use cases with repository
const createTaskUseCase = new CreateTaskUseCase(taskRepository);
const listTasksUseCase = new ListTasksUseCase(taskRepository);
const updateTaskUseCase = new UpdateTaskUseCase(taskRepository);
const deleteTaskUseCase = new DeleteTaskUseCase(taskRepository);
const getTaskUseCase = new GetTaskUseCase(taskRepository);

export const taskRouter = createTRPCRouter({
  list: protectedProcedure.query(async ({ ctx }) => {
    return listTasksUseCase.execute(ctx.user.id);
  }),

  get: protectedProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      return getTaskUseCase.execute(input.id, ctx.user.id);
    }),

  create: protectedProcedure
    .input(createTaskSchema)
    .mutation(async ({ ctx, input }) => {
      return createTaskUseCase.execute(input, ctx.user.id);
    }),

  update: protectedProcedure
    .input(updateTaskSchema)
    .mutation(async ({ ctx, input }) => {
      return updateTaskUseCase.execute(input, ctx.user.id);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await deleteTaskUseCase.execute(input.id, ctx.user.id);
      return { success: true };
    }),

  toggleComplete: protectedProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      // Get current task state
      const task = await getTaskUseCase.execute(input.id, ctx.user.id);
      // Toggle completed status
      return updateTaskUseCase.execute(
        { id: input.id, completed: !task.completed },
        ctx.user.id
      );
    }),
});
