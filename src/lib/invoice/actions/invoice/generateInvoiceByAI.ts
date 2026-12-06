'use server'

import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { aiInvoiceSchema } from "@/validators/aiInvoice.validator";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";



type AIError = {
  status?: number;
  code?: number | string;
  message?: string;
  name?: string;
};

function getAIErrorMessage(error: unknown): string {
  const err = (error ?? {}) as AIError;
  const msg = (err.message ?? "").toLowerCase();
  const status =
    err.status ?? (typeof err.code === "number" ? err.code : undefined);
  const has = (...words: string[]) => words.some((w) => msg.includes(w));

  if (status === 429 || has("429", "resource_exhausted", "quota", "rate limit", "too many requests")) {
    return "AI usage limit reached. Please try again in a few minutes.";
  }

  if (has("failed_precondition", "free tier", "billing")) {
    return "AI service billing is not set up. Please contact support.";
  }

  if (status === 401 || status === 403 || has("permission_denied", "api key", "api_key_invalid", "leaked", "unauthenticated")) {
    return "AI service is not configured correctly. Please contact support.";
  }

  if (status === 404 || has("is not found", "is not supported")) {
    return "AI model is currently unavailable. Please contact support.";
  }

  if (
    status === 504 ||
    err.name === "TimeoutError" ||
    err.name === "AbortError" ||
    has("deadline_exceeded", "timeout", "timed out", "fetch failed", "econnreset", "enotfound")
  ) {
    return "Request timed out. Please try again.";
  }

  if (status === 500 || status === 502 || status === 503 || has("overloaded", "unavailable", "internal")) {
    return "AI service is temporarily unavailable. Please try again shortly.";
  }

  if (has("safety", "blocked", "prohibited", "recitation")) {
    return "Your request could not be processed. Please rephrase it and try again.";
  }

  if (has("token") && has("exceed", "limit", "too long")) {
    return "Your prompt is too long. Please shorten it and try again.";
  }

  if (err.name === "OutputParserException" || err.name === "ZodError" || has("parse", "schema", "invalid json")) {
    return "Could not understand the AI response. Please try rephrasing your prompt.";
  }

  return "Failed to generate invoice. Please try again.";
}


const generateInvoiceNumber = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const random = Math.floor(10000 + Math.random() * 90000);

  return `INV-${year}${month}${day}-${random}`;
};

const llm = new ChatGoogleGenerativeAI({
  model: "gemini-3.1-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
  maxRetries: 2,
});

const structuredModel = llm.withStructuredOutput(
  aiInvoiceSchema,
  {
    name: "generate_invoice",
  },

);

export async function generateInvoiceByAIAction(prompt: string): Promise<GetAIResponse> {
  try {
    const currentUserId = (await getServerToken())?.userId;

    if (!currentUserId) {
      return {
        success: false,
        message: "Authentication required",
      };
    }

    if (!prompt?.trim()) {
      return {
        success: false,
        message: "Prompt is required",
      };
    }

    if (prompt.trim().length > 3000) {
      return {
        success: false,
        message: "Prompt cannot exceed 5000 characters",
      };
    }

    const systemPrompt = `
You are an AI invoice generation assistant.

Convert the user's natural language into structured invoice data.

Rules:
- Extract all available business information.
- Extract all available customer information.
- Extract all mentioned products and services.
- Never invent business or customer information.
- Missing string values must be empty strings.
- Missing tax percentage must be 0.
- Missing due date must be an empty string.
- Due date must be a full ISO 8601 UTC datetime, e.g. 2026-12-22T00:00:00.000Z.
- If no invoice items are mentioned, return an empty items array.
- Quantity must be a positive integer.
- Unit price must be a non-negative number.
- If description present then use it if not then add "Service/Item"
- Do not invent product prices.
- Return data matching the provided schema.

User request:
${prompt.trim()}
`;

    const invoice = await structuredModel.invoke(systemPrompt,
      { signal: AbortSignal.timeout(30_000) }
    );
    const data = {
      invoice: {
        invoiceNumber: generateInvoiceNumber(),
        issueDate: new Date().toISOString(),
        ...invoice,
        // "2026-12-22" => "2026-12-22T00:00:00.000Z"
        dueDate: /^\d{4}-\d{2}-\d{2}$/.test(invoice.dueDate)
          ? `${invoice.dueDate}T00:00:00.000Z`
          : invoice.dueDate,
      }
    }

    return {
      success: true,
      ...data,
    };


  } catch (error) {
    return { success: false, message: getAIErrorMessage(error) };
  }
}


export type GetAIResponse = ApiResponse<{
  invoice: {
    invoiceNumber: string;
    issueDate: string;
    dueDate: string;

    fromBusinessName: string;
    fromEmail: string;
    fromAddress: string;
    fromPhone: string;

    clientName: string;
    clientEmail: string;
    clientAddress: string;
    clientPhone: string;

    items: {
      description: string;
      qty: number;
      unitPrice: number;
    }[];

    taxPercent: number;
  };
}>;