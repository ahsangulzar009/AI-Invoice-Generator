'use server'

import { cookies } from "next/headers"
import { ApiResponse } from "@/ApiRespnse"

export async function logoutAction(): Promise<LogoutResponse> {
  try {
    const cookieStore = await cookies()
    cookieStore.delete('accessToken')

    return {
      success: true,
      message: 'Logged out successfully!',
    }
  } catch (error) {
    return {
      success: false,
      message: 'Internal Server Error for logout',
    }
  }
}

export type LogoutResponse = ApiResponse<{
  message: string
}>