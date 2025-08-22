import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { getAthleteAchievements } from "@/data-access/achievements";
import AchievementsClientPage from "./achievements-client";
import { getProfileCompletionUseCase } from '@/use-cases/profile-completion';

export default async function AchievementsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role !== "athlete") {
    redirect("/dashboard");
  }

  const achievements = await getAthleteAchievements(user.id);

  // Check if profile is approved
  const completionData = await getProfileCompletionUseCase();
  const isApproved = completionData.profileStatus === 'approved';
  const dashboardHref = isApproved ? '/dashboard/athlete' : '/dashboard/athlete#dashboard-sections';

  return <AchievementsClientPage achievements={achievements} dashboardHref={dashboardHref} />;
}