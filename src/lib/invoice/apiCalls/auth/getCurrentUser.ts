import { ApiResponse } from "@/ApiRespnse";
import { INVOICE_API_ROUTES } from "../../apiRoutes";


export const getCurrentUser = async (
  baseUrl: string,
  signal: AbortSignal
) => {
  try {
    const response = await fetch(
      baseUrl + INVOICE_API_ROUTES.getCurrentUser(),
      {
        method: "GET",
        credentials: "include",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        signal
      }
    )

    const res = await response.json() as CurrentUserResponse
    if (!response.ok) return { success: false, message: "Network error" }
    console.log("res", res)

    return { data: res, status: response.status }
  } catch (error) {
    return { success: false, message: "Error occurred while authenticating" }
  }
}

export type CurrentUserResponse = ApiResponse<{
  user: {
    id: string;
    email: string;
    name: string;
  }
}>