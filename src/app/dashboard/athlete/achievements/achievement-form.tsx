"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useServerAction } from "zsa-react";
import { LoaderButton } from "@/components/loader-button";
import { useToast } from "@/components/ui/use-toast";
import { createAchievementAction, updateAchievementAction } from "./actions";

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

type AchievementFormData = z.infer<typeof achievementSchema>;

interface AchievementFormProps {
  achievement?: {
    id: number;
    competitionName: string;
    year: number;
    category: string | null;
    place: number | null;
    additionalInfo: string | null;
  };
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function AchievementForm({
  achievement,
  onSuccess,
  onCancel,
}: AchievementFormProps) {
  const { toast } = useToast();
  const isEditing = !!achievement;

  const form = useForm<AchievementFormData>({
    resolver: zodResolver(achievementSchema),
    defaultValues: {
      competitionName: achievement?.competitionName || "",
      year: achievement?.year || currentYear,
      category: achievement?.category || "",
      place: achievement?.place || 1,
      additionalInfo: achievement?.additionalInfo || "",
    },
  });

  const { execute: createAchievement, isPending: isCreating } = useServerAction(
    createAchievementAction,
    {
      onSuccess: () => {
        toast({
          title: "Succes",
          description: "Realizarea a fost adăugată cu succes",
        });
        form.reset();
        onSuccess?.();
      },
      onError: ({ err }) => {
        let errorMessage = err.message;
        
        // Handle rate limit errors with Romanian translation
        if (err.message === "Rate limit exceeded") {
          errorMessage = "Ai atins limita de solicitări. Te rugăm să încerci din nou mai târziu.";
        }
        
        toast({
          title: "Eroare",
          description: errorMessage,
          variant: "destructive",
        });
      },
    }
  );

  const { execute: updateAchievement, isPending: isUpdating } = useServerAction(
    updateAchievementAction,
    {
      onSuccess: () => {
        toast({
          title: "Succes",
          description: "Realizarea a fost actualizată cu succes",
        });
        onSuccess?.();
      },
      onError: ({ err }) => {
        let errorMessage = err.message;
        
        // Handle rate limit errors with Romanian translation
        if (err.message === "Rate limit exceeded") {
          errorMessage = "Ai atins limita de solicitări. Te rugăm să încerci din nou mai târziu.";
        }
        
        toast({
          title: "Eroare",
          description: errorMessage,
          variant: "destructive",
        });
      },
    }
  );

  const isPending = isCreating || isUpdating;

  async function onSubmit(data: AchievementFormData) {
    if (isEditing && achievement) {
      await updateAchievement({
        id: achievement.id,
        ...data,
      });
    } else {
      await createAchievement(data);
    }
  }

  // Generate year options for the last 20 years
  const yearOptions = Array.from({ length: 21 }, (_, i) => currentYear - i);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="competitionName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Numele Competiției *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="ex. Campionatul Național de Înot"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Anul *</FormLabel>
                <FormControl>
                  <select
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    value={field.value}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  >
                    {yearOptions.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoria *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="ex. Sub 18, Senior, 100m Liber"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="place"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Locul *</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min="1"
                    max="50"
                    placeholder="1"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="additionalInfo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Informații Adiționale</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Orice detalii suplimentare despre această realizare"
                  className="min-h-80 m:min-h-32 resize-none"
                  {...field}
                  value={field.value || ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-2 justify-end">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Anulează
            </Button>
          )}
          <LoaderButton isLoading={isPending} type="submit">
            {isEditing ? "Actualizează Realizarea" : "Adaugă Realizare"}
          </LoaderButton>
        </div>
      </form>
    </Form>
  );
}