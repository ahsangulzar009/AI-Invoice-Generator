


import { ApiResponse } from '@/ApiRespnse';
import { ZodType, z } from 'zod'

export async function apiValidator<T extends ZodType>(
  body: unknown,
  schema: T
): Promise<ApiResponse<{ data: z.infer<T> }>> {
  const result = schema.safeParse(body)

  if (!result.success) {
    const errors = result.error.issues.map((err) => ({
      path: err.path,
      message: err.message
    }))

    return {
      success: false,
      message: "Invalid request data",
      userErrors: errors
    }
  }

   return { success: true, data: result.data }
}