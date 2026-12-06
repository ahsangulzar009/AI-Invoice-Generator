'use server'

import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { prisma } from "@/lib/prisma";

export type InvoiceStatus = 'DRAFT' | 'UNPAID' | 'PAID' | 'OVERDUE'

export async function updateInvoiceStatusAction(
  ids: string[],
  status: InvoiceStatus
): Promise<UpdateInvoiceStatusResponse> {
  try {
    const currentUserId = (await getServerToken())?.userId
    if (!currentUserId) {
      return { success: false, message: 'Authentication required' }
    }

    if (!Array.isArray(ids) || ids.length === 0) {
      return { success: false, message: 'Please select at least one invoice' }
    }

    const decoded = ids.map((id) => idParser.decode(id))
    if (decoded.some((id) => id === null || id === undefined)) {
      return { success: false, message: 'One or more invoice ids are invalid' }
    }

    const invoiceIds = [...new Set(decoded as number[])]

    const result = await prisma.invoice.updateMany({
      where: {
        id: { in: invoiceIds },
        userId: currentUserId,
        isDeleted: false,
      },
      data: { status },
    })

    if (result.count === 0) {
      return { success: false, message: 'Invoice not found' }
    }

    return {
      success: true,
      message: `${result.count} ${result.count > 1 ? 'invoices' : 'invoice'} marked as ${status}!`,
    }
  } catch (error) {
    return { success: false, message: 'Failed to update invoice status' }
  }
}

export type UpdateInvoiceStatusResponse = ApiResponse<{
  message: string
}>
