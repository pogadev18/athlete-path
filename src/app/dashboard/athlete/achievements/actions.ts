"use server";

import { z } from "zod";
import { authenticatedAction } from "@/lib/safe-action";
import { revalidatePath } from "next/cache";
import { rateLimitByKey } from "@/lib/limiter";
import {
  createAthleteAchievements,
  deleteAthleteAchievement,
  getAthleteAchievements,
  updateAthleteAchievement,
} from "@/data-access/achievements";

const currentYear = new Date().getFullYear();

const achievementSchema = z.object({
  competitionName: z
    .string()
    .min(5, "Numele competiției trebuie să aibă cel puțin 5 caractere")
    .max(255, "Numele competiției trebuie să aibă mai puțin de 255 caractere"),
  year: z
    .number()
    .min(currentYear - 20, `Anul trebuie să fie în ultimii 20 de ani`)
    .max(currentYear, `Anul nu poate fi în viitor`),
  category: z
    .string()
    .min(3, "Categoria trebuie să aibă cel puțin 3 caractere")
    .max(100, "Categoria trebuie să aibă mai puțin de 100 caractere"),
  place: z
    .number()
    .min(1, "Locul trebuie să fie cel puțin 1")
    .max(50, "Locul trebuie să fie mai mic de 50"),
  additionalInfo: z
    .string()
    .max(100, "Informațiile adiționale trebuie să aibă mai puțin de 100 caractere")
    .optional()
    .nullable(),
});

export const createAchievementAction = authenticatedAction
  .createServerAction()
  .input(achievementSchema)
  .handler(async ({ input, ctx }) => {
    const userId = ctx.user.id;

    // Rate limiting - 10 achievement creations per hour per user
    await rateLimitByKey({
      key: `achievement-create-${userId}`,
      limit: 10,
      window: 60 * 60 * 1000 // 1 hour
    });

    // Check if user has less than 10 achievements
    const existingAchievements = await getAthleteAchievements(userId);
    if (existingAchievements.length >= 10) {
      throw new Error("Poți avea maxim 10 realizări");
    }

    const achievementData = {
      competitionName: input.competitionName,
      year: input.year,
      category: input.category,
      place: input.place,
      ...(input.additionalInfo && { additionalInfo: input.additionalInfo }),
    };

    await createAthleteAchievements(userId, [achievementData]);

    revalidatePath("/dashboard/athlete/achievements");
    revalidatePath("/dashboard/athlete");
  });

export const updateAchievementAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      id: z.number(),
      ...achievementSchema.shape,
    })
  )
  .handler(async ({ input, ctx }) => {
    const userId = ctx.user.id;

    // Rate limiting - 20 achievement updates per hour per user
    await rateLimitByKey({
      key: `achievement-update-${userId}`,
      limit: 20,
      window: 60 * 60 * 1000 // 1 hour
    });

    // Verify that the achievement belongs to the user
    const achievements = await getAthleteAchievements(userId);
    const achievement = achievements.find((a) => a.id === input.id);
    
    if (!achievement) {
      throw new Error("Realizarea nu a fost găsită sau nu ai permisiunea să o editezi");
    }

    const updateData: any = {
      competitionName: input.competitionName,
      year: input.year,
      category: input.category,
      place: input.place,
    };
    
    if (input.additionalInfo !== null && input.additionalInfo !== undefined) {
      updateData.additionalInfo = input.additionalInfo || null;
    }

    await updateAthleteAchievement(input.id, updateData);

    revalidatePath("/dashboard/athlete/achievements");
    revalidatePath("/dashboard/athlete");
  });

export const deleteAchievementAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      id: z.number(),
    })
  )
  .handler(async ({ input, ctx }) => {
    const userId = ctx.user.id;

    // Rate limiting - 10 achievement deletions per hour per user
    await rateLimitByKey({
      key: `achievement-delete-${userId}`,
      limit: 10,
      window: 60 * 60 * 1000 // 1 hour
    });

    // Verify that the achievement belongs to the user
    const achievements = await getAthleteAchievements(userId);
    const achievement = achievements.find((a) => a.id === input.id);
    
    if (!achievement) {
      throw new Error("Realizarea nu a fost găsită sau nu ai permisiunea să o ștergi");
    }

    // Check if user has more than 2 achievements
    if (achievements.length <= 2) {
      throw new Error("Trebuie să păstrezi cel puțin 2 realizări");
    }

    await deleteAthleteAchievement(input.id);

    revalidatePath("/dashboard/athlete/achievements");
    revalidatePath("/dashboard/athlete");
  });