'use server'

import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { prisma } from "@/lib/prisma";

type StatusCounts = { DRAFT: number; UNPAID: number; PAID: number; OVERDUE: number }

export async function getInvoiceStatsAction(): Promise<GetInvoiceStatsResponse> {
  try {
    const currentUserId = (await getServerToken())?.userId
    if (!currentUserId) {
      return { success: false, message: 'Authentication required' }
    }

    const grouped = await prisma.invoice.groupBy({
      by: ['status', 'currency'],
      where: { userId: currentUserId, isDeleted: false },
      _count: { _all: true },
      _sum: { total: true },
    })

    const counts: StatusCounts = { DRAFT: 0, UNPAID: 0, PAID: 0, OVERDUE: 0 }
    const amounts: Record<string, { paid: number; unpaid: number; overdue: number }> = {}
    let invoiceCount = 0

    for (const group of grouped) {
      counts[group.status] += group._count._all
      invoiceCount += group._count._all

      const amount = group._sum.total?.toNumber() ?? 0
      const bucket = (amounts[group.currency] ??= { paid: 0, unpaid: 0, overdue: 0 })

      if (group.status === 'PAID') bucket.paid += amount
      if (group.status === 'UNPAID') bucket.unpaid += amount
      if (group.status === 'OVERDUE') bucket.overdue += amount
    }

    const currency =
      Object.keys(amounts).sort(
        (a, b) =>
          amounts[b].paid + amounts[b].unpaid + amounts[b].overdue -
          (amounts[a].paid + amounts[a].unpaid + amounts[a].overdue)
      )[0] ?? 'USD'

    const paid = amounts[currency]?.paid ?? 0
    const unpaid = amounts[currency]?.unpaid ?? 0
    const overdue = amounts[currency]?.overdue ?? 0

    return {
      success: true,
      invoiceCount,
      counts,
      currency,
      total: (paid + unpaid + overdue).toFixed(2),
      paid: paid.toFixed(2),
      unpaid: unpaid.toFixed(2),
      overdue: overdue.toFixed(2),
    }
  } catch (error) {
    return { success: false, message: 'Failed to load invoice stats' }
  }
}

export type GetInvoiceStatsResponse = ApiResponse<{
  invoiceCount: number
  counts: StatusCounts
  currency: string
  total: string
  paid: string
  unpaid: string
  overdue: string
}>
