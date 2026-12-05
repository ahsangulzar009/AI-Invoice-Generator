import { UpdateInvoiceSchema } from "@/validators/invoice.validator";
import { updateInvoiceAction, UpdateInvoiceResponse } from "../../actions/invoice/updateInvoice";
export { type UpdateInvoiceResponse } from "../../actions/invoice/updateInvoice";

export const updateInvoice = async (
  id: string,
  body: UpdateInvoiceSchema
) => {
  try {
    const res = (await updateInvoiceAction(id, body)) as UpdateInvoiceResponse
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while updating invoice" }
  }
}