import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { MessageSquare, Loader2 } from "lucide-react";

interface ReviewResponseDialogProps {
  reviewId: string;
  existingResponse?: { id: string; response: string } | null;
  onResponseAdded: () => void;
}

const ReviewResponseDialog = ({ reviewId, existingResponse, onResponseAdded }: ReviewResponseDialogProps) => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [response, setResponse] = useState(existingResponse?.response || "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!response.trim()) {
      toast({
        title: "Грешка",
        description: "Моля въведете отговор",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      if (existingResponse) {
        // Update existing response
        const { error } = await supabase
          .from("review_responses")
          .update({ response: response.trim() })
          .eq("id", existingResponse.id);

        if (error) throw error;
      } else {
        // Create new response
        const { error } = await supabase
          .from("review_responses")
          .insert({
            review_id: reviewId,
            lawyer_id: user.id,
            response: response.trim(),
          });

        if (error) throw error;
      }

      toast({
        title: "Успешно",
        description: existingResponse ? "Отговорът е обновен" : "Отговорът е добавен",
      });

      setOpen(false);
      setResponse("");
      onResponseAdded();
    } catch (error) {
      console.error("Error submitting response:", error);
      toast({
        title: "Грешка",
        description: "Неуспешно добавяне на отговор",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={existingResponse ? "outline" : "ghost"} size="sm">
          <MessageSquare className="mr-2 h-4 w-4" />
          {existingResponse ? "Редактирай отговор" : "Отговори"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-display">
              {existingResponse ? "Редактирай отговор" : "Отговори на отзив"}
            </DialogTitle>
            <DialogDescription>
              Отговорът ви ще бъде виден публично под отзива
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Напишете вашия отговор..."
              className="min-h-[120px]"
              required
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Откажи
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {existingResponse ? "Обнови" : "Публикувай"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewResponseDialog;
