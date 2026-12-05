
export const INVOICE_API_ROUTES = {
  getCurrentUser: () => "/api/auth/me",
  getBusinessProfile: () => "/api/business-profile",

  getInvoices: () => "/api/invoice",
  getInvoiceById: (id: string) => `/api/invoice/${id}`
}