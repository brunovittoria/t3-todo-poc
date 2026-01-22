import { CheckSquare } from "lucide-react";

export function TaskEmpty() {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <CheckSquare className="h-6 w-6 text-muted-foreground" />
      </div>
      <h3 className="mt-4 text-lg font-medium">Nenhuma task encontrada</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Comece criando sua primeira task clicando no botão acima.
      </p>
    </div>
  );
}
