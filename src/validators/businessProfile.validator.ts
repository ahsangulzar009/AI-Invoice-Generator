import { z } from "zod";



export const createBusinessProfileSchema = z.object({
  businessName: z.string().min(1, "Business Name is required"),
  email: z.email("Invalid email address").trim().toLowerCase().or(z.literal("")).nullish(),
  address: z.string().trim().nullish(),
  phone: z.string().trim().nullish(),
  taxId: z.string().trim().nullish(),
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
  defaultTaxPercent:z.coerce.number().nonnegative()
})

export const updateBusinessProfileSchema = createBusinessProfileSchema.partial()

export type CreateBusinessProfileSchemaInput = z.input<typeof createBusinessProfileSchema>
export type CreateBusinessProfileSchema = z.output<typeof createBusinessProfileSchema>
export type UpdateBusinessProfileSchemaInput = z.input<typeof updateBusinessProfileSchema>
export type UpdateBusinessProfileSchema = z.output<typeof updateBusinessProfileSchema>
