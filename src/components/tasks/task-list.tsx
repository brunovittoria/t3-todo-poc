"use client";

import { trpc } from "@/lib/trpc-client";
import { TaskItem } from "./task-item";
import { TaskEmpty } from "./task-empty";
import { Skeleton } from "@/components/ui/skeleton";

export function TaskList() {
  const { data: tasks, isLoading } = trpc.task.list.useQuery();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return <TaskEmpty />;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
