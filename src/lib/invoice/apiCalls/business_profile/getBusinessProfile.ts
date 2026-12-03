

import { ApiResponse } from "@/ApiRespnse";
import { INVOICE_API_ROUTES } from "../../apiRoutes";


export const getBusinessProfile = async (
  baseUrl: string,
  accessToken: string
) => {
  try {
    const response = await fetch(
      baseUrl + INVOICE_API_ROUTES.getBusinessProfile(),
      {
        method: "GET",
        credentials: "include",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          Cookie: `accessToken=${accessToken}`,
        }
      }
    )

    const res = await response.json() as GetBusinessProfileResponse

    if (!response.ok) console.log(res);

    return { data: res, status: response.status }
  } catch (error) {
    return { success: false, message: "Error occurred while authenticating" }
  }
}

export type GetBusinessProfileResponse = ApiResponse<{
  businessProfile: {
    id: string;
    businessName: string;
    email: string | null;
    address: string | null;
    phone: string | null;
    taxId: string | null;
    logoUrl: string | null;
    stampUrl: string | null;
    signatureUrl: string | null;
    signatureName: string | null;
    signatureTitle: string | null;
    defaultTaxPercent: string
  }
}>;