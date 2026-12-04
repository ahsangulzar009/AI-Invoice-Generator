import { ApiResponse } from "@/ApiRespnse";
import { deleteUpload, saveUpload } from "@/lib/fileHandle";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { apiValidator } from "@/lib/middleware/apiValidator";
import { prisma } from "@/lib/prisma";
import { UpdateInvoiceSchema, updateInvoivceSchema } from "@/validators/invoice.validator";


const trunc3 = (n: number) => Math.trunc((n + 1e-9) * 1000) / 1000;

export async function updateInvoiceAction(
  id: string,
  body: UpdateInvoiceSchema
): Promise<UpdateInvoiceResponse> {
  try {
    const currentUserId = (await getServerToken())?.userId
    if (!currentUserId) {
      return { success: false, message: 'Authentication required' }
    }

    const invoiceId = idParser.decode(id)
    if (!invoiceId) {
      return { success: false, message: 'Invalid invoice' }
    }

    const result = await apiValidator(body, updateInvoivceSchema)
    if (!result.success) return result
    const data = result.data

    const existing = await prisma.invoice.findFirst({
      where: { id: invoiceId, userId: currentUserId },
      include: { items: true },
    })
    if (!existing) {
      return { success: false, message: 'Invoice not found' }
    }

    const issueDate = data.issueDate ? new Date(data.issueDate) : existing.issueDate
    const dueDate =
      data.dueDate === undefined
        ? existing.dueDate
        : data.dueDate
          ? data.dueDate
          : null

    if (dueDate && dueDate < issueDate) {
      return { success: false, message: 'Due date cannot be before issue date' }
    }

    if (data.invoiceNumber && data.invoiceNumber !== existing.invoiceNumber) {
      const duplicate = await prisma.invoice.findUnique({
        where: { userId_invoiceNumber: { userId: currentUserId, invoiceNumber: data.invoiceNumber } },
        select: { id: true },
      })

      if (duplicate) {
        return { success: false, message: 'Invoice number already exists' }
      }
    }

    const itemsForTotals =
      data.items ??
      existing.items.map((i) => ({ qty: i.qty, unitPrice: i.unitPrice.toNumber() }))

    const taxPercent = data.taxPercent ?? existing.taxPercent.toNumber()
    const subtotal = trunc3(
      itemsForTotals.reduce((sum, item) => sum + item.qty * item.unitPrice, 0)
    )
    const tax = trunc3((subtotal * taxPercent) / 100)
    const total = trunc3(subtotal + tax)

    const [logoUrl, stampUrl, signatureUrl] = await Promise.all([
      data.logoUrl instanceof File ? saveUpload(data.logoUrl) : undefined,
      data.stampUrl instanceof File ? saveUpload(data.stampUrl) : undefined,
      data.signatureUrl instanceof File ? saveUpload(data.signatureUrl) : undefined,
    ])

    const updatedInvoice = await prisma.invoice.update({
      where: { id: existing.id },
      data: {
        invoiceNumber: data.invoiceNumber,
        issueDate,
        dueDate,

        fromBusinessName: data.fromBusinessName,
        fromEmail: data.fromEmail,
        fromAddress: data.fromAddress,
        fromPhone: data.fromPhone,
        fromTaxId: data.fromTaxId,

        clientName: data.clientName,
        clientEmail: data.clientEmail,
        clientAddress: data.clientAddress,
        clientPhone: data.clientPhone,

        currency: data.currency,
        status: data.status,

        logoUrl,
        stampUrl,
        signatureUrl,
        signatureName: data.signatureName,
        signatureTitle: data.signatureTitle,

        taxPercent,
        subtotal,
        tax,
        total,

        ...(data.items && {
          items: {
            deleteMany: {},
            create: data.items.map((item) => ({
              description: item.description,
              qty: item.qty,
              unitPrice: item.unitPrice,
            }))
          }
        })
      },

      select: {
        id: true,
        invoiceNumber: true,
        status: true,
        total: true,
      }
    })

    if (logoUrl && existing.logoUrl) await deleteUpload(existing.logoUrl)
    if (stampUrl && existing.stampUrl) await deleteUpload(existing.stampUrl)
    if (signatureUrl && existing.signatureUrl) await deleteUpload(existing.signatureUrl)

    return {
      success: true,
      invoice: {
        id: idParser.encode(updatedInvoice.id),
        invoiceNumber: updatedInvoice.invoiceNumber,
        status: updatedInvoice.status,
        total: updatedInvoice.total.toString(),
      },
    }

  } catch (error) {
     return { success: false, message: 'Failed to update invoice' }
  }
}


export type UpdateInvoiceResponse = ApiResponse<{
  invoice: {
    id: string
    invoiceNumber: string
    status: 'DRAFT' | 'UNPAID' | 'PAID' | 'OVERDUE'
    total: string
  }
}>