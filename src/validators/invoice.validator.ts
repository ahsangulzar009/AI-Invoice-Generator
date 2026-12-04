import * as z from 'zod'


export const createInvoiceSchema = z.object({
  invoiceNumber: z.string().trim().min(1, "Invoice Number is required"),
  issueDate: z.iso.datetime("Issue Date is required").trim(),
  dueDate: z.iso.datetime().trim().nullish(),

  fromBusinessName: z.string().trim().min(1, "Business Name is required"),
  fromEmail: z.email("Invalid email address").trim().toLowerCase(),
  fromAddress: z.string().trim().nullish(),
  fromPhone: z.string().trim().nullish(),
  fromTaxId: z.string().trim().nullish(),

  clientName: z.string().trim().min(1, "Client Name is required"),
  clientEmail: z.email("Invalid email address").trim().toLowerCase().or(z.literal("")).nullish(),
  clientAddress: z.string().trim().nullish(),
  clientPhone: z.string().trim().nullish(),

  currency: z.enum(["USD", "EUR"], {
    error: (issue) =>
      issue.input === undefined
        ? "Currency is required"
        : `Currency "${issue.input}" valid nahi hai. Allowed: USD, EUR`,
  }),
  status: z.enum(["DRAFT", "UNPAID", "PAID", "OVERDUE"], "Status can only be 'DRAFT, UNPAID, PAID, OVERDUE'"),

  logoUrl: z
    .instanceof(File)
    .refine((f) => f.size <= 4 * 1024 * 1024, "Max 4MB")
    .refine((f) => ['image/png', 'image/jpeg', 'image/webp'].includes(f.type), 'Only png/jpg/webp')
    .nullish(),
  stampUrl: z
    .instanceof(File)
    .refine((f) => f.size <= 4 * 1024 * 1024, "Max 4MB")
    .refine((f) => ['image/png', 'image/jpeg', 'image/webp'].includes(f.type), 'Only png/jpg/webp')
    .nullish(),
  signatureUrl: z
    .instanceof(File)
    .refine((f) => f.size <= 4 * 1024 * 1024, "Max 4MB")
    .refine((f) => ['image/png', 'image/jpeg', 'image/webp'].includes(f.type), 'Only png/jpg/webp')
    .nullish(),
  signatureName: z.string().trim().nullish(),
  signatureTitle: z.string().trim().nullish(),

  taxPercent: z.coerce.number("Tax Percentage must be a number").nonnegative("Tax Percentage must be positive number"),
  subtotal: z.coerce.number("Subtotal must be a number").nonnegative("Subtotal must be positive number"),
  tax: z.coerce.number("Tax must be a number").nonnegative("Tax must be positive number"),
  total: z.coerce.number("Total must be a number").nonnegative("Total must be positive number"),

  items: z.array(
    z.object({
      description: z.string().trim().min(1, "Description is required"),
      qty: z.coerce.number().int().min(1, "Qty must be at least 1"),
      unitPrice: z.coerce.number().nonnegative("Unit price must be positive"),
    })
  ).min(1, "At least one item is required")
})


export const updateInvoivceSchema = createInvoiceSchema.partial()


export type CreateInvoiceSchemaInput = z.input<typeof createInvoiceSchema>
export type CreateInvoiceSchema = z.output<typeof createInvoiceSchema>
export type UpdateInvoiceSchemaInput = z.output<typeof updateInvoivceSchema>
export type UpdateInvoiceSchema = z.output<typeof updateInvoivceSchema>



