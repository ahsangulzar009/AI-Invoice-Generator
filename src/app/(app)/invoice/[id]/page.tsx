import Link from "next/link";
import { cookies } from "next/headers";
import { Eye } from "lucide-react";

import ErrorFallback from "@/components/ErrorFallback";
import { Button } from "@/components/ui/button";
import { invoiceApi } from "@/lib/invoiceApiCall";
import InvoiceForm, {
  type InvoiceFormValues,
} from "../_components/InvoiceForm";

type Props = {
  params: Promise<{ id: string }>;
};

const InvoiceEditPage = async ({ params }: Props) => {
  const { id } = await params;
  const accessToken = (await cookies()).get("accessToken")?.value;

  if (!accessToken) {
    return (
      <ErrorFallback
        title="Authentication required"
        description="Please login to continue."
        actionLabel="Login"
        actionHref="/login"
      />
    );
  }

  /* ---------- invoice load ---------- */
  const result = await invoiceApi.getInvoiceById({ accessToken, id });
  const response = "data" in result ? result.data : undefined;

  if (!response || response.success !== true) {
    return (
      <ErrorFallback
        title="Invoice not found"
        description={
          response && response.success === false
            ? response.message
            : "We couldn't load this invoice. Please try again."
        }
        actionLabel="Back to invoices"
        actionHref="/invoice"
      />
    );
  }

  const invoice = response.invoice;

  const defaultValues: Partial<InvoiceFormValues> = {
    invoiceNumber: invoice.invoiceNumber,
    issueDate: invoice.issueDate,
    dueDate: invoice.dueDate ?? null,

    fromBusinessName: invoice.fromBusinessName,
    fromEmail: invoice.fromEmail,
    fromAddress: invoice.fromAddress ?? null,
    fromPhone: invoice.fromPhone ?? null,
    fromTaxId: invoice.fromTaxId ?? null,

    clientName: invoice.clientName,
    clientEmail: invoice.clientEmail ?? null,
    clientAddress: invoice.clientAddress ?? null,
    clientPhone: invoice.clientPhone ?? null,

    currency: invoice.currency === "EUR" ? "EUR" : "USD",
    status: invoice.status,

    logoUrl: null,
    stampUrl: null,
    signatureUrl: null,
    signatureName: invoice.signatureName ?? null,
    signatureTitle: invoice.signatureTitle ?? null,

    taxPercent: Number(invoice.taxPercent),
    subtotal: Number(invoice.subtotal),
    tax: Number(invoice.tax),
    total: Number(invoice.total),

    items: invoice.items.map((item) => ({
      description: item.description,
      qty: item.qty,
      unitPrice: Number(item.unitPrice),
    })),
  };

  return (
    <div>
      <InvoiceForm
        invoiceId={id}
        defaultValues={defaultValues}
        serverImages={{
          logoUrl: invoice.logoUrl ?? null,
          stampUrl: invoice.stampUrl ?? null,
          signatureUrl: invoice.signatureUrl ?? null,
        }}
      />
    </div>
  );
};

export default InvoiceEditPage;