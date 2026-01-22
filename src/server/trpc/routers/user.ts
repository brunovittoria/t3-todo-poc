import { createTRPCRouter, protectedProcedure } from "../trpc";
import { db } from "@/server/infrastructure/db";
import { users } from "@/server/infrastructure/db/schema";
import { desc } from "drizzle-orm";

export const userRouter = createTRPCRouter({
  list: protectedProcedure.query(async () => {
    const result = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        image: users.image,
        createdAt: users.createdAt,
      })
      .from(users)
      .orderBy(desc(users.createdAt));

    return result;
  }),

  me: protectedProcedure.query(async ({ ctx }) => {
    return ctx.user;
  }),
});
