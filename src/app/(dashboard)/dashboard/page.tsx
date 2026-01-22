import { headers } from "next/headers";
import { auth } from "@/server/infrastructure/auth";
import { api } from "@/lib/trpc-server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckSquare, ListTodo, CheckCircle, Clock } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Prefetch tasks for statistics
  const tasks = await api.task.list();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const stats = [
    {
      title: "Total de Tasks",
      value: totalTasks,
      icon: ListTodo,
      description: "Todas as suas tasks",
    },
    {
      title: "Concluídas",
      value: completedTasks,
      icon: CheckCircle,
      description: "Tasks finalizadas",
    },
    {
      title: "Pendentes",
      value: pendingTasks,
      icon: Clock,
      description: "Aguardando conclusão",
    },
    {
      title: "Taxa de Conclusão",
      value: `${completionRate}%`,
      icon: CheckSquare,
      description: "Produtividade geral",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Dashboard</h1>
        <p className="text-muted-foreground">
          Bem-vindo de volta, <span className="font-medium text-foreground">{session?.user?.name}</span>!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* User Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Suas Informações</CardTitle>
          <CardDescription>Dados da sua conta</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Nome:</span>
            <span className="text-sm font-medium">{session?.user?.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Email:</span>
            <span className="text-sm font-medium">{session?.user?.email}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
