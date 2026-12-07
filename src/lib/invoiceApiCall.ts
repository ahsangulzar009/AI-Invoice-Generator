import { InvoiceApi } from "./invoice/invoiceApi";

const baseUrl = typeof window !== "undefined" ? "" : process.env.NEXT_PUBLIC_BASE_URL ?? "";

export const invoiceApi = new InvoiceApi(baseUrl);