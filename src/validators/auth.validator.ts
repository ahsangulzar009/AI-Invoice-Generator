
import {z} from 'zod'

export const signupSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  email: z.email("Invalid email address").trim().toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 character")
})



export const signinSchema = z.object({
  email: z.email("Invalid email address").trim().toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 character")
})

export type SignUpSchema = z.infer<typeof signupSchema>
export type SignInSchema = z.infer<typeof signinSchema>