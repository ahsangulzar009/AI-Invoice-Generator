import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import InvoiceTablePage from "./_components/InvoiceTablePage";
import { cookies } from "next/headers";
import ErrorFallback from "@/components/ErrorFallback";
import { invoiceApi } from "@/lib/invoiceApiCall";


type Props = {
  searchParams: Promise<{ status?: string; search?: string }>;
}
const STATUSES = ["DRAFT", "UNPAID", "PAID", "OVERDUE"] as const;
type Status = (typeof STATUSES)[number];

const InvoiceManagementPage = async ({ searchParams }: Props) => {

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

  const { status, search } = await searchParams;
  const upperStatus = status?.toUpperCase();
  const validStatus = STATUSES.includes(upperStatus as Status)
    ? (upperStatus as Status)
    : undefined;

  const result = await invoiceApi.getInvoices({
    accessToken,
    params: { status: validStatus, search },
  });

  if (!("data" in result) || !result.data?.success) {
    return (
      <ErrorFallback
        title="Failed to load invoices"
        description="We couldn't load your invoices. Please try again."
        actionLabel="Retry"
        actionHref="/invoices"
      />
    );
  }

  
  return (
    <div className="space-y-6 px-18 mt-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Invoice Management</h1>
          <p className="text-sm text-muted-foreground">
            Search, filter, and manage your invoices with powerful AI tools
          </p>
        </div>

        <Button className="h-12 w-40">
          <Link href="/create-invoice" className="inline-flex items-center gap-2">
            <Plus className="size-4" /> Create Invoice
          </Link>
        </Button>
      </div>

    <InvoiceTablePage
        invoices={result.data.invoices}
        initialSearch={search ?? ""}
        initialStatus={validStatus?.toLowerCase() ?? "all"}
      />
    </div>
  );
};

export default InvoiceManagementPage;