import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";



export async function GET(req: NextRequest) {
  try {
    const currentUserId = (await getServerToken())?.userId
    if (!currentUserId) {
      return NextResponse.json<GetInvoicesResponse>(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')?.toUpperCase()
    const search = searchParams.get('search')?.trim()

    const pageParam = Number(searchParams.get('page'))
    const limitParam = Number(searchParams.get('limit'))
    const page = Number.isFinite(pageParam) && pageParam > 0 ? Math.floor(pageParam) : 1
    const limit =
      Number.isFinite(limitParam) && limitParam > 0
        ? Math.min(Math.floor(limitParam), MAX_LIMIT)
        : DEFAULT_LIMIT

    if (status && !STATUSES.includes(status as Status)) {
      return NextResponse.json<GetInvoicesResponse>(
        { success: false, message: 'Invalid status' },
        { status: 400 }
      )
    }

    const where = {
      userId: currentUserId,
      isDeleted: false,
      ...(status && { status: status as Status }),
      ...(search && {
        OR: [
          { invoiceNumber: { contains: search, mode: "insensitive" as const } },
          { clientName: { contains: search, mode: "insensitive" as const } },
          { clientEmail: { contains: search, mode: "insensitive" as const } },
          { fromEmail: { contains: search, mode: "insensitive" as const } },
          { clientPhone: { contains: search, mode: "insensitive" as const } },
        ]
      })
    }

    const [total, invoices] = await Promise.all([
      prisma.invoice.count({ where }),
      prisma.invoice.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          invoiceNumber: true,
          issueDate: true,
          dueDate: true,
          clientName: true,
          clientEmail: true,
          currency: true,
          status: true,
          total: true,
          createdAt: true,
        }
      })
    ])

    return NextResponse.json<GetInvoicesResponse>({
      success: true,
      invoices: invoices.map((inv) => ({
        ...inv,
        id: idParser.encode(inv.id),
        issueDate: inv.issueDate.toISOString(),
        dueDate: inv.dueDate?.toISOString() ?? null,
        createdAt: inv.createdAt.toISOString(),
        total: inv.total.toString(),
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      }
    }, { status: 200 })


  } catch (error) {
    return NextResponse.json<GetInvoicesResponse>(
      { success: false, message: 'Internal Server Error while getting invoices list' },
      { status: 500 }
    )
  }
}

const STATUSES = ["DRAFT", "UNPAID", "PAID", "OVERDUE"] as const
const DEFAULT_LIMIT = 10
const MAX_LIMIT = 10
type Status = (typeof STATUSES)[number]
export type GetInvoicesResponse = ApiResponse<{
  invoices: {
    id: string
    invoiceNumber: string
    issueDate: string
    dueDate: string | null
    clientName: string
    clientEmail: string | null
    currency: string
    status: Status
    total: string
    createdAt: string
  }[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}>