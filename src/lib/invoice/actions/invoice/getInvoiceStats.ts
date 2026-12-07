'use server'

import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { prisma } from "@/lib/prisma";

type StatusCounts = { DRAFT: number; UNPAID: number; PAID: number; OVERDUE: number }

export async function getInvoiceStatsAction(): Promise<GetInvoiceStatsResponse> {
  try {
    const currentUserId = (await getServerToken())?.userId
    if (!currentUserId) {
      return { success: false, message: 'Authentication required' }
    }

    const [grouped, recent] = await Promise.all([
      prisma.invoice.groupBy({
        by: ['status', 'currency'],
        where: { userId: currentUserId, isDeleted: false },
        _count: { _all: true },
        _sum: { total: true },
      }),
      prisma.invoice.findMany({
        where: { userId: currentUserId, isDeleted: false },
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          invoiceNumber: true,
          clientName: true,
          status: true,
          total: true,
          currency: true,
          createdAt: true,
        },
      }),
    ])

    const counts: StatusCounts = { DRAFT: 0, UNPAID: 0, PAID: 0, OVERDUE: 0 }
    const perCurrency: Record<
      string,
      { invoiceCount: number; billed: number; paid: number; unpaid: number; overdue: number }
    > = {}
    let invoiceCount = 0

    for (const group of grouped) {
      counts[group.status] += group._count._all
      invoiceCount += group._count._all

      const amount = group._sum.total?.toNumber() ?? 0
      const bucket = (perCurrency[group.currency] ??= {
        invoiceCount: 0,
        billed: 0,
        paid: 0,
        unpaid: 0,
        overdue: 0,
      })

      bucket.invoiceCount += group._count._all
      bucket.billed += amount

      if (group.status === 'PAID') bucket.paid += amount
      if (group.status === 'UNPAID') bucket.unpaid += amount
      if (group.status === 'OVERDUE') bucket.overdue += amount
    }

    const currencies = Object.entries(perCurrency)
      .map(([currency, value]) => ({
        currency,
        invoiceCount: value.invoiceCount,
        total: value.billed.toFixed(2),
        paid: value.paid.toFixed(2),
        unpaid: value.unpaid.toFixed(2),
        overdue: value.overdue.toFixed(2),
      }))
      .sort((a, b) => Number(b.total) - Number(a.total))

    return {
      success: true,
      invoiceCount,
      counts,
      currencies,
      recentInvoices: recent.map((invoice) => ({
        ...invoice,
        id: idParser.encode(invoice.id),
        total: invoice.total.toFixed(2),
        createdAt: invoice.createdAt.toISOString(),
      })),
    }
  } catch (error) {
    return { success: false, message: 'Failed to load invoice stats' }
  }
}

export type GetInvoiceStatsResponse = ApiResponse<{
  invoiceCount: number
  counts: StatusCounts
  currencies: {
    currency: string
    invoiceCount: number
    total: string
    paid: string
    unpaid: string
    overdue: string
  }[]
  recentInvoices: {
    id: string
    invoiceNumber: string
    clientName: string
    status: 'DRAFT' | 'UNPAID' | 'PAID' | 'OVERDUE'
    total: string
    currency: string
    createdAt: string
  }[]
}>
