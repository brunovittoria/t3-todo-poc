import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/server/infrastructure/auth";

export default async function HomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Redirect based on auth status
  if (session) {
    redirect("/dashboard");
  } else {
    redirect("/sign-in");
  }
}
