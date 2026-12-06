import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import InvoiceTablePage from "./_components/InvoiceTablePage";
import { cookies } from "next/headers";
import ErrorFallback from "@/components/ErrorFallback";
import { invoiceApi } from "@/lib/invoiceApiCall";

type Props = {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
};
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

  const { status: st, search, page: pageParam } = await searchParams;
  const page = Number(pageParam) > 0 ? Math.floor(Number(pageParam)) : 1;
  const upperStatus = st?.toUpperCase();
  const validStatus = STATUSES.includes(upperStatus as Status)
    ? (upperStatus as Status)
    : undefined;

  const { data, status } = await invoiceApi.getInvoices({
    accessToken,
    params: { status: validStatus, search, page },
  });

  if (!data || !status) {
    return (
      <ErrorFallback
        title="Failed to load invoices"
        description="We couldn't load your invoices. Please try again."
        actionLabel="Retry"
        actionHref="/invoice"
      />
    );
  }

  if (!data.success) {
    return (
      <ErrorFallback
        title="Invoices unavailable"
        description="Your invoices is currently unavailable."
        actionLabel="Go to Home Page"
        actionHref="/"
      />
    );
  }

  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-10 xl:px-18 mt-4 sm:mt-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="flex items-center gap-2 text-2xl font-bold leading-tight sm:gap-3 sm:text-3xl">
            <FileText className="shrink-0 text-primary size-6 sm:size-7" />
            <span className="wrap-break-word">Invoice Management</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            Search, filter, and manage your invoices with powerful AI tools
          </p>
        </div>

        <Button className="h-11 w-full sm:h-12 sm:w-40 sm:shrink-0">
          <Link
            href="/invoice/create"
            className="inline-flex items-center justify-center gap-2"
          >
            <Plus className="size-4" />
            Create Invoice
          </Link>
        </Button>
      </div>

      <InvoiceTablePage
        invoices={data.invoices}
        initialSearch={search ?? ""}
        initialStatus={validStatus?.toLowerCase() ?? "all"}
        page={data.pagination.page}
        totalPages={data.pagination.totalPages}
        total={data.pagination.total}
      />
    </div>
  );
};

export default InvoiceManagementPage;