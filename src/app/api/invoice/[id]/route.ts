import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const t0 = Date.now();
  try {
    const currentUserId = (await getServerToken())?.userId
    console.log("1. Auth:", Date.now() - t0, "ms");
    if (!currentUserId) {
      return NextResponse.json<GetInvoiceByIdResponse>(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { id } = await params
    const invoiceId = idParser.decode(id)
    if (!invoiceId) {
      return NextResponse.json<GetInvoiceByIdResponse>(
        { success: false, message: 'Invalid invoice id' },
        { status: 400 }
      )
    }

    const invoice = await prisma.invoice.findFirst({
      where: { id: invoiceId, userId: currentUserId, isDeleted: false },
      select: {
        id: true,
        invoiceNumber: true,
        issueDate: true,
        dueDate: true,
        fromBusinessName: true,
        fromEmail: true,
        fromAddress: true,
        fromPhone: true,
        fromTaxId: true,
        clientName: true,
        clientEmail: true,
        clientAddress: true,
        clientPhone: true,
        currency: true,
        status: true,
        logoUrl: true,
        stampUrl: true,
        signatureUrl: true,
        signatureName: true,
        signatureTitle: true,
        taxPercent: true,
        subtotal: true,
        tax: true,
        total: true,
        createdAt: true,
        updatedAt: true,
        items: {
          select: { id: true, description: true, qty: true, unitPrice: true },
          orderBy: { id: 'asc' },
        },
      },
    });
    console.log("2. DB:", Date.now() - t0, "ms");
    if (!invoice) {
      return NextResponse.json<GetInvoiceByIdResponse>(
        { success: false, message: 'Invoice not found' },
        { status: 404 }
      )
    }

    return NextResponse.json<GetInvoiceByIdResponse>(
      {
        success: true,
        invoice: {
          id: idParser.encode(invoice.id),
          invoiceNumber: invoice.invoiceNumber,
          issueDate: invoice.issueDate.toISOString(),
          dueDate: invoice.dueDate?.toISOString() ?? null,

          fromBusinessName: invoice.fromBusinessName,
          fromEmail: invoice.fromEmail,
          fromAddress: invoice.fromAddress,
          fromPhone: invoice.fromPhone,
          fromTaxId: invoice.fromTaxId,

          clientName: invoice.clientName,
          clientEmail: invoice.clientEmail,
          clientAddress: invoice.clientAddress,
          clientPhone: invoice.clientPhone,

          currency: invoice.currency,
          status: invoice.status,

          logoUrl: invoice.logoUrl,
          stampUrl: invoice.stampUrl,
          signatureUrl: invoice.signatureUrl,
          signatureName: invoice.signatureName ?? null,
          signatureTitle: invoice.signatureTitle ?? null,

          taxPercent: invoice.taxPercent.toString(),
          subtotal: invoice.subtotal.toString(),
          tax: invoice.tax.toString(),
          total: invoice.total.toString(),

          items: invoice.items.map((item) => ({
            id: idParser.encode(item.id),
            description: item.description,
            qty: item.qty,
            unitPrice: item.unitPrice.toString(),
          })),

          createdAt: invoice.createdAt.toISOString(),
          updatedAt: invoice.updatedAt.toISOString(),
        },
      },
      { status: 200 }
    )


  } catch (error) {
    return NextResponse.json<GetInvoiceByIdResponse>(
      { success: false, message: 'Internal Server Error while getting invoice detail' },
      { status: 500 }
    )
  }
}


export type GetInvoiceByIdResponse = ApiResponse<{
  invoice: {
    id: string
    invoiceNumber: string
    issueDate: string
    dueDate: string | null

    fromBusinessName: string
    fromEmail: string
    fromAddress: string | null
    fromPhone: string | null
    fromTaxId: string | null

    clientName: string
    clientEmail: string | null
    clientAddress: string | null
    clientPhone: string | null

    currency: string
    status: 'DRAFT' | 'UNPAID' | 'PAID' | 'OVERDUE'

    logoUrl: string | null
    stampUrl: string | null
    signatureUrl: string | null
    signatureName: string | null
    signatureTitle: string | null

    taxPercent: string
    subtotal: string
    tax: string
    total: string

    items: {
      id: string
      description: string
      qty: number
      unitPrice: string
    }[]

    createdAt: string
    updatedAt: string
  }
}>