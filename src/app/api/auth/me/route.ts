import { ApiResponse } from "@/ApiRespnse";
import { idParser } from "@/lib/idParser";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('accessToken')?.value

    if (!token) {
      return NextResponse.json<CurrentUserResponse>(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number, email: string, name: string }
    if (!payload) {
      return NextResponse.json<CurrentUserResponse>({
        success: false,
        message: "Invalid or expired token"
      }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId }
    })

    if (!user) {
      return NextResponse.json<CurrentUserResponse>(
        { success: false, message: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json<CurrentUserResponse>(
      { success: true, user: { ...user, id: idParser.encode(user.id) } },
      { status: 200 }
    )

  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Internal Server Error' },
      { status: 500 }
    )
  }
}

export type CurrentUserResponse = ApiResponse<{
  user: {
    id: string;
    email: string;
    name: string;
  }
}>