import { InvoiceApi } from "./invoice/invoiceApi";

export const invoiceApi = new InvoiceApi(
  process.env.NEXT_PUBLIC_BASE_URL!
)