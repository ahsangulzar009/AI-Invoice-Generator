"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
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
    );
    router.push("/invoice");
    router.refresh();
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          {isEditing ? "Edit Invoice" : "Create Invoice"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isEditing
            ? "Update invoice details, line items and branding"
            : "Fill in the invoice details, add line items and configure branding"}
        </p>
      </div>

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-5 sm:space-y-6"
          noValidate
        >

          <InvoiceDetails />

          <BillFrom />

          <BillTo />

          <InvoiceItems />

          <DigitalAssets serverImages={serverImages} />

          <div className="flex justify-end pb-6">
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
    </div>
  );
};

export default InvoiceForm;