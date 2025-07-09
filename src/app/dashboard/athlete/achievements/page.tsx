import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { getAthleteAchievements } from "@/data-access/achievements";
import AchievementsClientPage from "./achievements-client";

export default async function AchievementsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role !== "athlete") {
    redirect("/dashboard");
  }

  const achievements = await getAthleteAchievements(user.id);

  return <AchievementsClientPage achievements={achievements} />;
}