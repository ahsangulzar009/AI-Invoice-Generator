import { cookies } from "next/headers";

import ErrorFallback from "@/components/ErrorFallback";
import { invoiceApi } from "@/lib/invoiceApiCall";
import PreviewInvoice from "./_components/PreviewInvoice";

type Props = {
  params: Promise<{ id: string }>;
};

const PreviewPage = async ({ params }: Props) => {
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

  const { data } = await invoiceApi.getInvoiceById({ accessToken, id });

  if (!data || !data.success) {
    return (
      <ErrorFallback
        title="Invoice not found"
        description={
          data && data.success === false
            ? data.message
            : "We couldn't load this invoice. Please try again."
        }
        actionLabel="Back to invoices"
        actionHref="/invoice"
      />
    );
  }

  return <PreviewInvoice invoice={data.invoice} />;
};

export default PreviewPage;