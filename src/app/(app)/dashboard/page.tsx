
import { cookies } from "next/headers";

import ErrorFallback from "@/components/ErrorFallback";
import { invoiceApi } from "@/lib/invoiceApiCall";
import Dashboard from "./_components/Dashboard";

const DashboardPage = async () => {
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

  const [statsRes, listRes] = await Promise.all([
    invoiceApi.getInvoiceStats(),
    invoiceApi.getInvoices({ accessToken, params: { limit: 5 } }),
  ]);

  const stats = statsRes.data;
  const list = listRes.data;

  if (!stats || !stats.success || !list || !list.success) {
    return (
      <ErrorFallback
        title="Failed to load dashboard"
        description="We couldn't load your dashboard. Please try again."
        actionLabel="Retry"
        actionHref="/dashboard"
      />
    );
  }

  return <Dashboard stats={stats} invoices={list.invoices} />;
};

export default DashboardPage;
