
import ErrorFallback from "@/components/ErrorFallback";
import { invoiceApi } from "@/lib/invoiceApiCall";
import Dashboard from "./_components/Dashboard";

const DashboardPage = async () => {
  const { data } = await invoiceApi.getInvoiceStats();

  if (!data) {
    return (
      <ErrorFallback
        title="Failed to load dashboard"
        description="We couldn't load your dashboard. Please try again."
        actionLabel="Retry"
        actionHref="/dashboard"
      />
    );
  }

  if (!data.success) {
    const isAuthError = data.message === "Authentication required";

    return (
      <ErrorFallback
        title={isAuthError ? "Authentication required" : "Dashboard unavailable"}
        description={
          isAuthError
            ? "Please login to continue."
            : "Your dashboard is currently unavailable."
        }
        actionLabel={isAuthError ? "Login" : "Go to Home Page"}
        actionHref={isAuthError ? "/login" : "/"}
      />
    );
  }

  return <Dashboard stats={data} />;
};

export default DashboardPage;
