"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { invoiceApi } from "@/lib/invoiceApiCall";
import type { GetAIResponse } from "@/lib/invoice/";

export type AiInvoice = Extract<GetAIResponse, { success: true }>["invoice"];

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGenerated: (invoice: AiInvoice) => void;
};

type PromptForm = { prompt: string };

const GenerateInvoiceByAIDialog = ({ open, onOpenChange, onGenerated }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PromptForm>({ defaultValues: { prompt: "" } });

  async function onSubmit({ prompt }: PromptForm) {
    const { data } = await invoiceApi.generateInvoiceByAI({ prompt: prompt.trim() });

    if (!data || !data.success) {
      toast.error(data?.message ?? "Failed to generate invoice");
      return;
    }

    onGenerated(data.invoice);
    toast.success("Invoice generated. Please review and save it.");
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              Generate with AI
            </DialogTitle>
            <DialogDescription>
              Describe the invoice in plain language and we&apos;ll fill the form for you.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-1.5">
            <label htmlFor="ai-prompt" className="text-sm font-medium">
              Describe your invoice: 
            </label>
            <Textarea
              id="ai-prompt"
              placeholder="e.g. Invoice for John Doe from Acme Trading, 5 hours of web design at $40/hour, 10% tax"
              className="min-h-32 mt-2"
              maxLength={3000}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.prompt)}
              {...register("prompt", {
                validate: (value) =>
                  value.trim().length > 0 || "Please describe the invoice first.",
              })}
            />
            {errors.prompt && (
              <p className="text-sm text-destructive">{errors.prompt.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              disabled={isSubmitting}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="cursor-pointer" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : <Sparkles />}
              {isSubmitting ? "Generating..." : "Generate"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default GenerateInvoiceByAIDialog;