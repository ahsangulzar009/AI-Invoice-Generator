import { CreateInvoiceSchema } from "@/validators/invoice.validator";
import { createInvoiceAction, CreateInvoiceResponse } from "../../actions/invoice/createInvoice";
export { type CreateInvoiceResponse } from "../../actions/invoice/createInvoice";


export const createInvoice = async (
  body: CreateInvoiceSchema
) =>{
  try {
    const res = (await createInvoiceAction(body)) as CreateInvoiceResponse
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while creating invoice" }
  }
}