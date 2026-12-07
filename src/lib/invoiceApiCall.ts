import { InvoiceApi } from "./invoice/invoiceApi";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

if (!baseUrl) {
  throw new Error("NEXT_PUBLIC_BASE_URL is not defined");
}

export const invoiceApi = new InvoiceApi(baseUrl);