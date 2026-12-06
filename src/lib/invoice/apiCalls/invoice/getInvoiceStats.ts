import {
  getInvoiceStatsAction,
  type GetInvoiceStatsResponse,
} from "../../actions/invoice/getInvoiceStats";
export { type GetInvoiceStatsResponse } from "../../actions/invoice/getInvoiceStats";

export const getInvoiceStats = async () => {
  try {
    const res = (await getInvoiceStatsAction()) as GetInvoiceStatsResponse;
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while loading invoice stats" };
  }
};
