"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, Loader2, Save, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { invoiceApi } from "@/lib/invoiceApiCall";
import {
  createInvoiceSchema,
  type CreateInvoiceSchema,
  type CreateInvoiceSchemaInput,
} from "@/validators/invoice.validator";
import { generateInvoiceNumber } from "./generateInvoiceNumber";
import BillFrom from "./BillFrom";
import BillTo from "./BillTo";
import DigitalAssets from "./DigitalAssets";
import InvoiceDetails from "./InvoiceDetails";
import InvoiceItems from "./InvoiceItems";
import GenerateInvoiceByAIDialog, { type AiInvoice } from "./GenerateInvoiceByAIDialog";
import Link from "next/link";


export type InvoiceFormValues = CreateInvoiceSchemaInput;

export type InvoiceServerImages = {
  logoUrl: string | null;
  stampUrl: string | null;
  signatureUrl: string | null;
};

type Props = {
  defaultValues?: Partial<InvoiceFormValues>;
  serverImages?: InvoiceServerImages;
  invoiceId?: string;
  submitLabel?: string;
};

const InvoiceForm = ({
  defaultValues,
  serverImages,
  invoiceId,
  submitLabel,
}: Props) => {


  const methods = useForm<InvoiceFormValues, unknown, CreateInvoiceSchema>({
    resolver: zodResolver(createInvoiceSchema),
    defaultValues: {
      invoiceNumber: defaultValues?.invoiceNumber ?? generateInvoiceNumber(),
      issueDate: defaultValues?.issueDate ?? new Date().toISOString(),
      dueDate: defaultValues?.dueDate ?? null,

      fromBusinessName: defaultValues?.fromBusinessName ?? "",
      fromEmail: defaultValues?.fromEmail ?? "",
      fromAddress: defaultValues?.fromAddress ?? null,
      fromPhone: defaultValues?.fromPhone ?? null,
      fromTaxId: defaultValues?.fromTaxId ?? null,

      clientName: defaultValues?.clientName ?? "",
      clientEmail: defaultValues?.clientEmail ?? null,
      clientAddress: defaultValues?.clientAddress ?? null,
      clientPhone: defaultValues?.clientPhone ?? null,

      currency: defaultValues?.currency ?? "USD",
      status: defaultValues?.status ?? "DRAFT",

      logoUrl: defaultValues?.logoUrl ?? null,
      stampUrl: defaultValues?.stampUrl ?? null,
      signatureUrl: defaultValues?.signatureUrl ?? null,
      signatureName: defaultValues?.signatureName ?? null,
      signatureTitle: defaultValues?.signatureTitle ?? null,

      taxPercent: defaultValues?.taxPercent ?? 0,
      subtotal: defaultValues?.subtotal ?? 0,
      tax: defaultValues?.tax ?? 0,
      total: defaultValues?.total ?? 0,

      items: defaultValues?.items ?? [{ description: "", qty: 0, unitPrice: 0 }],
    },
    mode: "onTouched",
  });

  const { isSubmitting } = methods.formState;
  const router = useRouter();
  const isEditing = Boolean(invoiceId);
  const [aiOpen, setAiOpen] = useState(false);

  function handleAIGenerated(invoice: AiInvoice) {
    const current = methods.getValues();

    methods.reset({
      ...current,
      invoiceNumber: invoice.invoiceNumber || current.invoiceNumber,
      issueDate: invoice.issueDate || current.issueDate,
      dueDate: invoice.dueDate || current.dueDate,

      fromBusinessName: invoice.fromBusinessName || current.fromBusinessName,
      fromEmail: invoice.fromEmail || current.fromEmail,
      fromAddress: invoice.fromAddress || current.fromAddress,
      fromPhone: invoice.fromPhone || current.fromPhone,

      clientName: invoice.clientName || current.clientName,
      clientEmail: invoice.clientEmail || current.clientEmail,
      clientAddress: invoice.clientAddress || current.clientAddress,
      clientPhone: invoice.clientPhone || current.clientPhone,

      taxPercent: invoice.taxPercent || current.taxPercent,
      items: invoice.items.length ? invoice.items : current.items,
    });
  }

  async function onSubmit(values: CreateInvoiceSchema) {
    const { data } = invoiceId
      ? await invoiceApi.updateInvoice({ id: invoiceId, data: values })
      : await invoiceApi.createInvoice(values);

    if (!data || !data.success) {
      toast.error(data?.message ?? "Something went wrong");
      return;
    }

    toast.success(
      `Invoice ${data.invoice.invoiceNumber} ${isEditing ? "updated" : "created"
      } successfully`,
    )
    router.push(`/invoice/${data.invoice.id}/preview`);
    router.refresh();
  };

  return (
    <div className="mx-auto flex h-[calc(100dvh-4rem)] w-full max-w-6xl flex-col overflow-hidden">

      <div className="sticky top-0 z-20 flex shrink-0 flex-col gap-3 border-b border-border/60 bg-background/95 px-3 py-3 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4 lg:px-6">
        <div className="min-w-0 space-y-1">
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
            {isEditing ? "Edit Invoice" : "Create Invoice"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isEditing
              ? "Update invoice details, line items and branding"
              : "Fill in the invoice details, add line items and configure branding"}
          </p>
        </div>

        <div className="flex w-full shrink-0 gap-2 sm:w-auto">
          <Button
            type="button"
            variant="outline"
            onClick={() => setAiOpen(true)}
            className="h-10 w-full cursor-pointer border-primary/40 text-primary hover:text-primary sm:w-auto"
          >
            <Sparkles />
            Generate with AI
          </Button>

          {
            isEditing &&
            <Button
              variant="outline"
              className="h-10 w-full shrink-0 text-primary border-primary hover:text-primary sm:w-35"
              nativeButton={false}
              render={<Link href={`/invoice/${invoiceId}/preview`} />}
            >
              <Eye />
              Preview
            </Button>
          }
        </div>
      </div>

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
          noValidate
        >
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-3 py-4 sm:space-y-6 sm:px-5 sm:py-6 lg:px-6">
            <InvoiceDetails />

            <BillFrom />

            <BillTo />

            <InvoiceItems />

            <DigitalAssets serverImages={serverImages} />
          </div>

          <div className="sticky bottom-0 z-20 flex shrink-0 flex-col gap-3 border-t border-border/60 bg-background/95 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:flex-row sm:justify-end sm:gap-4 sm:px-5 sm:py-4 lg:px-6">
            <Button
              type="button"
              onClick={() => router.push("/invoice")}
              variant="outline"
              disabled={isSubmitting}
              className="h-11 w-full cursor-pointer text-sm border-primary sm:w-48"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 w-full cursor-pointer text-sm sm:w-48"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : <Save />}
              {isSubmitting
                ? "Saving..."
                : (submitLabel ??
                  (isEditing ? "Update Invoice" : "Save Invoice"))}
            </Button>
          </div>
        </form>
      </FormProvider>

      <GenerateInvoiceByAIDialog
        open={aiOpen}
        onOpenChange={setAiOpen}
        onGenerated={handleAIGenerated}
      />
    </div>
  );
};

export default InvoiceForm;