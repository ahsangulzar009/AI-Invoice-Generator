

import { ApiResponse } from "@/ApiRespnse";
import { INVOICE_API_ROUTES } from "../../apiRoutes";


export const getInvoices = async (
  baseUrl: string,
  accessToken: string,
  params?: {
    status?: "DRAFT" | "UNPAID" | "PAID" | "OVERDUE";
    search?: string;
    page?: number;
    limit?: number;
  }
) => {
  try {

    const url = new URL(
      baseUrl + INVOICE_API_ROUTES.getInvoices()
    )

    if (params?.status) url.searchParams.set("status", params.status);
    if (params?.search?.trim()) url.searchParams.set("search", params.search.trim());
    if (params?.page && params.page > 0) url.searchParams.set("page", String(params.page));
    if (params?.limit && params.limit > 0) url.searchParams.set("limit", String(params.limit));

    const response = await fetch(url.toString(), {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Cookie: `accessToken=${accessToken}`,
      }
    })

    const res = (await response.json()) as GetInvoicesResponse;
    if (!response.ok) console.log(res);

    return { data: res, status: response.status }
  } catch (error) {
    return { success: false, message: "Error occurred while getting invoices list" }
  }
}

export type GetInvoicesResponse = ApiResponse<{
  invoices: {
    id: string
    invoiceNumber: string
    issueDate: string
    dueDate: string | null
    clientName: string
    clientEmail: string | null
    currency: string
    status: "DRAFT" | "UNPAID" | "PAID" | "OVERDUE"
    total: string
    createdAt: string
  }[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}>