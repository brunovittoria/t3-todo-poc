import "server-only";
import { cache } from "react";
import { createCallerFactory, createTRPCContext } from "@/server/trpc/trpc";
import { appRouter } from "@/server/trpc/routers";
import { createHydrationHelpers } from "@trpc/react-query/rsc";
import { makeQueryClient } from "./query-client";

// Create caller for server-side usage
const createCaller = createCallerFactory(appRouter);

// Cached context per request
const getContext = cache(createTRPCContext);

// Server-side caller
export const api = createCaller(getContext);

// Hydration helpers for SSR
export const { trpc: trpcServer, HydrateClient } = createHydrationHelpers<typeof appRouter>(
  api,
  makeQueryClient
);
