import {
  deleteInvoicesAction,
  type DeleteInvoicesResponse,
} from "../../actions/invoice/deleteInvoices";
export { type DeleteInvoicesResponse } from "../../actions/invoice/deleteInvoices";


export const deleteInvoice = async (
  ids: string[],
) => {
  try {
    const res = (await deleteInvoicesAction(ids)) as DeleteInvoicesResponse
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while deleting invoice" }
  }
}