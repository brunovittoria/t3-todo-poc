"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc-client";
import type { Task } from "@/server/domain/entities/task";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { TaskEditDialog } from "./task-edit-dialog";
import { TaskDeleteDialog } from "./task-delete-dialog";
import { cn } from "@/lib/utils";

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const utils = trpc.useUtils();

  const toggleMutation = trpc.task.toggleComplete.useMutation({
    onSuccess: () => {
      utils.task.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleToggle = () => {
    toggleMutation.mutate({ id: task.id });
  };

  return (
    <>
      <Card className={cn("transition-opacity", task.completed && "opacity-60")}>
        <CardContent className="flex items-start gap-4 p-4">
          <div className="pt-0.5">
            {toggleMutation.isPending ? (
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            ) : (
              <Checkbox
                checked={task.completed}
                onCheckedChange={handleToggle}
                className="h-5 w-5"
              />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3
              className={cn(
                "font-medium truncate",
                task.completed && "line-through text-muted-foreground"
              )}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {task.description}
              </p>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              Criada em {new Date(task.createdAt).toLocaleDateString("pt-BR")}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setIsEditOpen(true)}
            >
              <Pencil className="h-4 w-4" />
              <span className="sr-only">Editar</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => setIsDeleteOpen(true)}
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Excluir</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <TaskEditDialog
        task={task}
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
      />

      <TaskDeleteDialog
        task={task}
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
      />
    </>
  );
}
