import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/server/infrastructure/auth";
import { DashboardSidebar } from "@/components/layout";
import { HydrateClient } from "@/lib/trpc-server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <HydrateClient>
      <DashboardSidebar>{children}</DashboardSidebar>
    </HydrateClient>
  );
}
