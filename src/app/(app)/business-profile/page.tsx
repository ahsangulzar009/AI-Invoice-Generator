import { invoiceApi } from "@/lib/invoiceApiCall";
import BusinessProfile from "./_componenets";
import ErrorFallback from "@/components/ErrorFallback";
import { cookies } from "next/headers";



const BusinessProfilePage = async () => {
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

  const { data, status } = await invoiceApi.getBusinessProfile({ accessToken });

  if (status === 404) {
    return <BusinessProfile profile={null} />;
  }

  if (!data || !status) {
    return (
      <ErrorFallback
        title="Failed to load profile"
        description="We couldn't load your business profile. Please try again."
        actionLabel="Retry"
        actionHref="/business-profile"
      />
    );
  }

  if (!data.success) {
    return (
      <ErrorFallback
        title="Profile unavailable"
        description="Your business profile is currently unavailable."
        actionLabel="Go to Dashboard"
        actionHref="/dashboard"
      />
    );
  }

  return (
    <BusinessProfile profile={data.businessProfile} />
  )
}

export default BusinessProfilePage