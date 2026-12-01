

import { NextRequest, NextResponse } from 'next/server'
import { ZodType, z } from 'zod'

export async function apiValidator(
  req: NextRequest,
  schema: ZodType
): Promise<NextResponse | z.infer<ZodType>> {
  const body = await req.json()
  const result = schema.safeParse(body)

  if (!result.success) {
    const errors = result.error.issues.map((err) => ({
      path: err.path,
      message: err.message
    }))

    return NextResponse.json(
      {
        success: false,
        message: "Invalid request data",
        userErrors: errors
      },
      { status: 422 }
    )
  }

  return result.data
}