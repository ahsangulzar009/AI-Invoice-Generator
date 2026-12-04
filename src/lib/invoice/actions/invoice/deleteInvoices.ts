'use server'

import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { prisma } from "@/lib/prisma";


export async function deleteInvoicesAction(ids: string[]): Promise<DeleteInvoicesResponse> {
  try {
    const currentUserId = (await getServerToken())?.userId
    if (!currentUserId) {
      return { success: false, message: 'Authentication required' }
    }

    if (!Array.isArray(ids) || ids.length === 0) {
      return { success: false, message: 'Please select an invoice for deletion' }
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
        isDeleted: false
      },
      data: { isDeleted: true }
    })
    if (result.count === 0) {
      return { success: false, message: `No ${invoiceIds.length > 1 ? "Invoices" : "invoice"} found` }
    }

    return {
      success: true,
      message: `${result.count} ${result.count > 1 ? "invoices" : "invoice"} deleted!`,
    }


  } catch (error) {
    return { success: false, message: 'Failed to delete invoice(s)' }
  }
}

export type DeleteInvoicesResponse = ApiResponse<{
  message: string
}>

