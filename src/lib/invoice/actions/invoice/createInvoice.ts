'use server'

import { ApiResponse } from "@/ApiRespnse";
import { saveUpload } from "@/lib/fileHandle";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { apiValidator } from "@/lib/middleware/apiValidator";
import { prisma } from "@/lib/prisma";
import { createInvoiceSchema, CreateInvoiceSchema } from "@/validators/invoice.validator";

const trunc3 = (n: number) => Math.trunc((n + 1e-9) * 1000) / 1000;

export async function createInvoiceAction(body: CreateInvoiceSchema): Promise<CreateInvoiceResponse> {
  try {
    const currentUserId = (await getServerToken())?.userId
    if (!currentUserId) {
      return { success: false, message: 'Authentication required' }
    }

    const result = await apiValidator(body, createInvoiceSchema)
    if (!result.success) return result
    const data = result.data

    const issueDate = new Date(data.issueDate)
    const dueDate = data.dueDate ? new Date(data.dueDate) : null

    if (dueDate && dueDate < issueDate) {
      return { success: false, message: 'Due date cannot be before issue date' }
    }

    const duplicate = await prisma.invoice.findUnique({
      where: { userId_invoiceNumber: { userId: currentUserId, invoiceNumber: data.invoiceNumber } },
      select: { id: true }
    })
    if (duplicate) {
      return { success: false, message: 'Invoice number already exists' }
    }

    const subtotal = trunc3(
      data.items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0)
    )

    const tax = trunc3((subtotal * data.taxPercent) / 100)
    const total = trunc3(subtotal + tax)

    const [logoUrl, stampUrl, signatureUrl] = await Promise.all([
      data.logoUrl instanceof File ? saveUpload(data.logoUrl) : data.logoUrl,
      data.stampUrl instanceof File ? saveUpload(data.stampUrl) : data.stampUrl,
      data.signatureUrl instanceof File ? saveUpload(data.signatureUrl) : data.signatureUrl,
    ])

    const createdInvoice = await prisma.invoice.create({
      data: {
        userId: currentUserId,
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

        taxPercent: data.taxPercent,
        subtotal,
        tax,
        total,

        items: {
          create: data.items.map((item) => ({
            description: item.description,
            qty: item.qty,
            unitPrice: item.unitPrice,
          })),
        }
      },
      select: {
        id: true,
        invoiceNumber: true,
        status: true,
        total: true,
      }
    })

    return {
      success: true,
      invoice: {
        id: idParser.encode(createdInvoice.id),
        invoiceNumber: createdInvoice.invoiceNumber,
        status: createdInvoice.status,
        total: createdInvoice.total.toString(),
      }
    }

  } catch (error) {
    return { success: false, message: 'Failed to create invoice' }
  }
}



export type CreateInvoiceResponse = ApiResponse<{
  invoice: {
    id: string
    invoiceNumber: string
    status: 'DRAFT' | 'UNPAID' | 'PAID' | 'OVERDUE'
    total: string
  }
}>