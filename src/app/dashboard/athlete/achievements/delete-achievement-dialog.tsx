"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useServerAction } from "zsa-react";
import { deleteAchievementAction } from "./actions";
import { useToast } from "@/components/ui/use-toast";
import { LoaderButton } from "@/components/loader-button";

interface DeleteAchievementDialogProps {
  achievementId: number;
  competitionName: string;
  totalAchievements: number;
}

export function DeleteAchievementDialog({
  achievementId,
  competitionName,
  totalAchievements,
}: DeleteAchievementDialogProps) {
  const { toast } = useToast();
  const isLastAllowedAchievement = totalAchievements <= 2;

  const { execute: deleteAchievement, isPending } = useServerAction(
    deleteAchievementAction,
    {
      onSuccess: () => {
        toast({
          title: "Succes",
          description: "Realizarea a fost ştearsă cu succes",
        });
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

  async function handleDelete() {
    await deleteAchievement({ id: achievementId });
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          disabled={isLastAllowedAchievement}
          title={
            isLastAllowedAchievement
              ? "Trebuie să păstrezi cel puțin 2 realizări"
              : "Șterge realizarea"
          }
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Șterge Realizarea</AlertDialogTitle>
          <AlertDialogDescription>
            Ești sigur că vrei să ștergi "{competitionName}"? Această acțiune
            nu poate fi anulată.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Anulează</AlertDialogCancel>
          <LoaderButton
            isLoading={isPending}
            onClick={handleDelete}
            variant="destructive"
          >
            Șterge
          </LoaderButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}