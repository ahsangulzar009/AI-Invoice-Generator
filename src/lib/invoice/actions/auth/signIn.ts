'use server'

import { signinSchema, SignInSchema } from "@/validators/auth.validator";
import { cookies } from "next/headers";
import jwt from 'jsonwebtoken'
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { ApiResponse } from "@/ApiRespnse";


export async function signInAction(body: SignInSchema): Promise<SignInResponse> {
  try {
    const result = signinSchema.safeParse(body)

    if (!result.success) {
      return {
        success: false,
        message: 'Invalid request data',
        userErrors: result.error.issues.map((err) => ({
          path: err.path,
          message: err.message
        }))
      }
    }

    const { email, password } = result.data

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return {
        success: false,
        message: 'Invalid email or password'
      }
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return {
        success: false,
        message: 'Invalid email or password',
      }
    }

    const token = jwt.sign(
      { userId: user.id, name: user.name, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    )

    const cookieStore = await cookies()
    cookieStore.set('accessToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7
    })

    return {
      success: true,
      message: 'Logged in successfully!',
    }
  } catch (error) {
    return { success: false, message: 'Internal Server Error for login' }
  }
}

export type SignInResponse = ApiResponse<{
  message: string
}>