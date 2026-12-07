import { InvoiceApi } from "./invoice/invoiceApi";

const baseUrl = typeof window !== "undefined" ? "" : process.env.BASE_URL ?? "";

export const invoiceApi = new InvoiceApi(baseUrl);