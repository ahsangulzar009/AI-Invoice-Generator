'use server'

import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { signupSchema, SignUpSchema } from '@/validators/auth.validator';
import { prisma } from '@/lib/prisma';
import { ApiResponse } from '@/ApiRespnse';
import { apiValidator } from '@/lib/middleware/apiValidator';

export async function signUpAction(body: SignUpSchema): Promise<SignUpResponse> {
  try {
    const result = await apiValidator(body, signupSchema)
    if (!result.success) return result

    const { name, email, password } = result.data

    const exists = await prisma.user.findUnique({ where: { email } })
    if (exists) {
      return { success: false, message: 'Email already exists' }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    })

    const token = jwt.sign({ userId: user.id, name: user.name, email: user.email }, process.env.JWT_SECRET!, {
      expiresIn: '7d'
    })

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
      message: "Account created successfully!"
    }

  } catch (error) {
    return { success: false, message: "Internal Server Error for signup" }
  }
}

export type SignUpResponse = ApiResponse<{
  message: string
}>