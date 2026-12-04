import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";



export async function GET(req: NextResponse) {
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

    if (status && !STATUSES.includes(status as Status)) {
      return NextResponse.json<GetInvoicesResponse>(
        { success: false, message: 'Invalid status' },
        { status: 400 }
      )
    }

    const invoices = await prisma.invoice.findMany({
      where: {
        userId: currentUserId,
        isDeleted: false,
        ...(status && { status: status as Status }),
        ...(search && {
          OR: [
            { invoiceNumber: { contains: search, mode: "insensitive" } },
            { clientName: { contains: search, mode: "insensitive" } },
            { clientEmail: { contains: search, mode: "insensitive" } },
            { fromEmail: { contains: search, mode: "insensitive" } },
            { clientPhone: { contains: search, mode: "insensitive" } },
          ]
        }
        )
      },
      orderBy: { createdAt: 'desc' },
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

    return NextResponse.json<GetInvoicesResponse>({
      success: true,
      invoices: invoices.map((inv) => ({
        ...inv,
        id: idParser.encode(inv.id),
        issueDate: inv.issueDate.toISOString(),
        dueDate: inv.dueDate?.toISOString() ?? null,
        createdAt: inv.createdAt.toISOString(),
        total: inv.total.toString(),
      }))
    }, { status: 200 })


  } catch (error) {
    return NextResponse.json<GetInvoicesResponse>(
      { success: false, message: 'Internal Server Error while getting invoices list' },
      { status: 500 }
    )
  }
}

const STATUSES = ["DRAFT", "UNPAID", "PAID", "OVERDUE"] as const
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
}>