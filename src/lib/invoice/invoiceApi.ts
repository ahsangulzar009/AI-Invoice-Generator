import { SignInSchema, SignUpSchema } from "@/validators/auth.validator";
import { signIn as signInFunc } from "./apiCalls/auth/signIn";
import { signUp as signUpFunc } from "./apiCalls/auth/signUp";
import { getCurrentUser as getCurrentUserFunc } from "./apiCalls/auth/getCurrentUser";
import { logout as logoutFunc } from "./apiCalls/auth/logout";
import { CreateBusinessProfileSchema, UpdateBusinessProfileSchema } from "@/validators/businessProfile.validator";
import { createBusinessProfile as createBusinessProfileFunc } from "./apiCalls/business_profile/createBusinessProfile";
import { updateBusinessProfile as updateBusinessProfileFunc } from "./apiCalls/business_profile/updateBusinessProfile";
import { getBusinessProfile as getBusinessProfileFunc } from "./apiCalls/business_profile/getBusinessProfile";
import { createInvoice as createInvoiceFunc } from "./apiCalls/invoice/createInvoice";
import { CreateInvoiceSchema, UpdateInvoiceSchema } from "@/validators/invoice.validator";
import { updateInvoice as updateInvoiceFunc } from "./apiCalls/invoice/updateInvoice";
import { deleteInvoice as deleteInvoiceFunc } from "./apiCalls/invoice/deleteInvoice";
import { updateInvoiceStatus as updateInvoiceStatusFunc, type InvoiceStatus } from "./apiCalls/invoice/updateInvoiceStatus";
import { generateInvoiceByAI as generateInvoiceByAIFunc } from "./apiCalls/invoice/genereInvoiceByAI";
import { getInvoices as getInvoicesFunc } from "./apiCalls/invoice/getInvoices";
import { getInvoiceById as getInvoiceByIdFunc } from "./apiCalls/invoice/getInvoiceById";
import { getInvoiceStats as getInvoiceStatsFunc } from "./apiCalls/invoice/getInvoiceStats";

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

  createBusinessProfile(data: CreateBusinessProfileSchema) {
    return createBusinessProfileFunc(data)
  }
  updateBusinessProfile(data: UpdateBusinessProfileSchema) {
    return updateBusinessProfileFunc(data)
  }

  getBusinessProfile({ accessToken }: { accessToken: string }) {
    return getBusinessProfileFunc(this.BaseUrl, accessToken)
  }

  createInvoice(data: CreateInvoiceSchema) {
    return createInvoiceFunc(data)
  }

  updateInvoice({ id, data }: { id: string, data: UpdateInvoiceSchema }) {
    return updateInvoiceFunc(id, data)
  }

  deleteInvoice({ ids }: { ids: string[] }) {
    return deleteInvoiceFunc(ids)
  }

  updateInvoiceStatus({ ids, status }: { ids: string[], status: InvoiceStatus }) {
    return updateInvoiceStatusFunc(ids, status)
  }

  generateInvoiceByAI({ prompt }: { prompt: string }) {
    return generateInvoiceByAIFunc(prompt)
  }

  getInvoices(
    { accessToken, params }: { accessToken: string, params?: { status?: "DRAFT" | "UNPAID" | "PAID" | "OVERDUE", search?: string, page?: number, limit?: number } }
  ) {
    return getInvoicesFunc(this.BaseUrl, accessToken, params)
  }

  getInvoiceById(
    { accessToken, id }: { accessToken: string, id: string }
  ) {
    return getInvoiceByIdFunc(this.BaseUrl, accessToken, id)
  }

  getInvoiceStats() {
    return getInvoiceStatsFunc()
  }

}