import { api } from "@/lib/trpc-server";
import { TaskList, TaskCreateDialog } from "@/components/tasks";

export default async function TasksPage() {
  // Prefetch tasks on server for hydration
  await api.task.list();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Tasks</h1>
          <p className="text-muted-foreground">
            Gerencie suas tarefas de forma eficiente
          </p>
        </div>
        <TaskCreateDialog />
      </div>

      {/* Task List */}
      <TaskList />
    </div>
  );
}
