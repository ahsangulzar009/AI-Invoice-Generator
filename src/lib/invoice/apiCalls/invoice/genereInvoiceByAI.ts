
import {
  generateInvoiceByAIAction,
  type GetAIResponse,
} from "../../actions/invoice/generateInvoiceByAI";
export { type GetAIResponse } from "../../actions/invoice/generateInvoiceByAI"


export const generateInvoiceByAI = async (
  prompt: string
) => {
  try {
    const res = await generateInvoiceByAIAction(prompt) as GetAIResponse
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while generating invoice" }
  }
}