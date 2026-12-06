import * as z from "zod";

export const aiInvoiceSchema = z.object({
  dueDate: z
    .string()
    .describe(
      "Invoice payment due date as a full ISO 8601 UTC datetime, e.g. 2026-12-22T00:00:00.000Z. Empty string if not provided."
    ),

  fromBusinessName: z.string().describe("Name of the business issuing this invoice. Empty string if not provided."),
  fromEmail: z.string().describe("Email address of the business issuing the invoice. Empty string if not provided."),
  fromAddress: z.string().describe("Complete address of the business issuing the invoice. Empty string if not provided."),
  fromPhone: z.string().describe("Contact phone number of the business issuing the invoice. Empty string if not provided."),

  clientName: z.string().describe("Full name of the customer receiving the invoice. Empty string if not provided."),
  clientEmail: z.string().describe("Customer's email address. Empty string if not provided."),
  clientAddress: z.string().describe("Customer's billing address. Empty string if not provided."),
  clientPhone: z.string().describe("Customer's contact phone number. Empty string if not provided."),
  taxPercent: z.number().nonnegative().describe("Tax percentage applied to the invoice. Use 0 if not provided."),

  items: z.array(
    z.object({
      description: z.string().describe("Name or description of the product or service."),
      qty: z.number().int().min(1).describe("Number of units purchased. Must be at least 1."),
      unitPrice: z.number().nonnegative().describe("Price of a single unit, excluding tax."),
    })
  ).describe("List of all products or services included in the invoice. Empty array if none."),
});

export type AIInvoiceSchema = z.infer<typeof aiInvoiceSchema>;