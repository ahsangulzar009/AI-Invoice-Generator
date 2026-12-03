import { SignInSchema, SignUpSchema } from "@/validators/auth.validator";
import { signIn as signInFunc } from "./apiCalls/auth/signIn";
import { signUp as signUpFunc } from "./apiCalls/auth/signUp";
import { getCurrentUser as getCurrentUserFunc } from "./apiCalls/auth/getCurrentUser";
import { logout as logoutFunc } from "./apiCalls/auth/logout";
import { CreateBusinessProfileSchema, UpdateBusinessProfileSchema } from "@/validators/businessProfile.validator";
import { createBusinessProfile as createBusinessProfileFunc } from "./apiCalls/business_profile/createBusinessProfile";
import { updateBusinessProfile as updateBusinessProfileFunc } from "./apiCalls/business_profile/updateBusinessProfile";
import { getBusinessProfile as getBusinessProfileFunc } from "./apiCalls/business_profile/getBusinessProfile";

export class InvoiceApi {
  private readonly BaseUrl: string

  constructor(baseUrl: string) {
    this.BaseUrl = baseUrl
  }

  signIn({ email, password }: SignInSchema) {
    return signInFunc({ email, password })
  }

  signUp({ name, email, password }: SignUpSchema) {
    return signUpFunc({ name, email, password })
  }

  getCurrentUser({ signal }: { signal: AbortSignal }) {
    return getCurrentUserFunc(this.BaseUrl, signal)
  }

  logout() {
    return logoutFunc()
  }

  createBusinessProfile(data: CreateBusinessProfileSchema){
    return createBusinessProfileFunc(data)
  }
  updateBusinessProfile(data: UpdateBusinessProfileSchema){
    return updateBusinessProfileFunc(data)
  }

  getBusinessProfile({accessToken}:{accessToken: string}){
    return getBusinessProfileFunc(this.BaseUrl, accessToken)
  }

}