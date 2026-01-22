import { createTRPCRouter } from "../trpc";
import { taskRouter } from "./task";
import { userRouter } from "./user";

export const appRouter = createTRPCRouter({
  task: taskRouter,
  user: userRouter,
});

export type AppRouter = typeof appRouter;
