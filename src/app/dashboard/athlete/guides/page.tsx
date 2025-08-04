import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import GuidesClientPage from "./guides-client";

export default async function GuidesPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role !== "athlete") {
    redirect("/dashboard");
  }

  return <GuidesClientPage />;
}