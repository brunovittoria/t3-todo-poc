import { api } from "@/lib/trpc-server";
import { UserList } from "@/components/users";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default async function UsersPage() {
  // Prefetch users on server for hydration
  const users = await api.user.list();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Usuários</h1>
        <p className="text-muted-foreground">
          Visualize os usuários cadastrados no sistema
        </p>
      </div>

      {/* Stats Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{users.length}</div>
          <p className="text-xs text-muted-foreground">
            Usuários registrados na plataforma
          </p>
        </CardContent>
      </Card>

      {/* User List */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Lista de Usuários</h2>
        <UserList />
      </div>
    </div>
  );
}
