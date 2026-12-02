import { SignInSchema, SignUpSchema } from "@/validators/auth.validator";
import { signIn } from "./apiCalls/auth/signIn";
import { signUp } from "./apiCalls/auth/signUp";
import { getCurrentUser } from "./apiCalls/auth/getCurrentUser";

export class InvoiceApi {
  private readonly BaseUrl: string

  constructor(baseUrl: string) {
    this.BaseUrl = baseUrl
  }

  signIn({ email, password }: { email: string, password: string }) {
    return signIn({ email, password })
  }

  signUp({ name, email, password }: { name: string, email: string, password: string }) {
    return signUp({ name, email, password })
  }

  getCurrentUser({ signal }: { signal: AbortSignal }) {
    return getCurrentUser(this.BaseUrl, signal)
  }


}