import { cookies } from "next/headers";

import ErrorFallback from "@/components/ErrorFallback";
import { invoiceApi } from "@/lib/invoiceApiCall";
import InvoiceForm from "../_components/InvoiceForm";

const CreateInvoice = async () => {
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


  const { data } = await invoiceApi.getBusinessProfile({ accessToken });
  const profile = data && data.success === true ? data.businessProfile : null;

  const defaultValues = profile
    ? {
      fromBusinessName: profile.businessName ?? "",
      fromEmail: profile.email ?? "",
      fromAddress: profile.address ?? null,
      fromPhone: profile.phone ?? null,
      fromTaxId: profile.taxId ?? null,
      signatureName: profile.signatureName ?? null,
      signatureTitle: profile.signatureTitle ?? null,
      taxPercent: profile?.defaultTaxPercent,
      logoUrl: profile.logoUrl ?? null,
      stampUrl: profile.stampUrl ?? null,
      signatureUrl: profile.signatureUrl ?? null,
    }
    : undefined;

  return (
    <InvoiceForm
      defaultValues={defaultValues}
      serverImages={
        profile
          ? {
            logoUrl: profile.logoUrl ?? null,
            stampUrl: profile.stampUrl ?? null,
            signatureUrl: profile.signatureUrl ?? null,
          }
          : undefined
      }
    />
  );
};

export default CreateInvoice;