import {
  updateInvoiceStatusAction,
  type InvoiceStatus,
  type UpdateInvoiceStatusResponse,
} from "../../actions/invoice/updateInvoiceStatus";
export {
  type InvoiceStatus,
  type UpdateInvoiceStatusResponse,
} from "../../actions/invoice/updateInvoiceStatus";

export const updateInvoiceStatus = async (
  ids: string[],
  status: InvoiceStatus,
) => {
  try {
    const res = (await updateInvoiceStatusAction(ids, status)) as UpdateInvoiceStatusResponse;
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while updating invoice status" };
  }
};
