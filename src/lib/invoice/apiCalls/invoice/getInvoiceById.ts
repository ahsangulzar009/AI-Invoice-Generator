import { ApiResponse } from "@/ApiRespnse";
import { INVOICE_API_ROUTES } from "../../apiRoutes";

export const getInvoiceById = async (
  baseUrl: string,
  accessToken: string,
  id: string
) => {
  try {
    const url = new URL(
      baseUrl + INVOICE_API_ROUTES.getInvoiceById(id)
    );

    const response = await fetch(url.toString(), {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Cookie: `accessToken=${accessToken}`,
      },
    });

    const res = (await response.json()) as GetInvoiceByIdResponse;

    if (!response.ok) console.log(res);

    return { data: res, status: response.status };
  } catch (error) {
    return {
      success: false,
      message: "Error occurred while getting invoice detail",
    };
  }
};

export type GetInvoiceByIdResponse = ApiResponse<{
  invoice: {
    id: string;
    invoiceNumber: string;
    issueDate: string;
    dueDate: string | null;

    fromBusinessName: string;
    fromEmail: string;
    fromAddress: string | null;
    fromPhone: string | null;
    fromTaxId: string | null;

    clientName: string;
    clientEmail: string | null;
    clientAddress: string | null;
    clientPhone: string | null;

    currency: string;
    status: "DRAFT" | "UNPAID" | "PAID" | "OVERDUE";

    logoUrl: string | null;
    stampUrl: string | null;
    signatureUrl: string | null;
    signatureName: string | null;
    signatureTitle: string | null;

    taxPercent: string;
    subtotal: string;
    tax: string;
    total: string;

    items: {
      id: string;
      description: string;
      qty: number;
      unitPrice: string;
    }[];

    createdAt: string;
    updatedAt: string;
  };
}>;