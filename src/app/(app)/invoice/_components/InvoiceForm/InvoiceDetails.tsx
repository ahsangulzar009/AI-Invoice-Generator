"use client";

import { FileText, RefreshCw } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DatePickerTime } from "@/components/ui/date-picker";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { generateInvoiceNumber } from "./generateInvoiceNumber";
import { CreateInvoiceSchemaInput } from "@/validators/invoice.validator";


const CURRENCIES = [
  { value: "USD", name: "US Dollar", symbol: "$" },
  { value: "EUR", name: "Euro", symbol: "€" },
] as const;

const STATUSES = [
  { value: "DRAFT", label: "Draft", color: "bg-slate-400" },
  { value: "UNPAID", label: "Unpaid", color: "bg-amber-500" },
  { value: "PAID", label: "Paid", color: "bg-emerald-500" },
  { value: "OVERDUE", label: "Overdue", color: "bg-red-500" },
] as const;

const InvoiceDetails = () => {
  const { control } = useFormContext<CreateInvoiceSchemaInput>();

  return (
    <Card className="w-full min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <FileText className="size-5 shrink-0 text-primary" />
          Invoice Details
        </CardTitle>
      </CardHeader>

      <CardContent className="min-w-0 space-y-6">
        <FieldGroup className="grid min-w-0 grid-cols-1 items-start gap-4 md:grid-cols-2">
          <Controller
            control={control}
            name="invoiceNumber"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel htmlFor={field.name}>Invoice Number</FieldLabel>
                  <button
                    type="button"
                    onClick={() => field.onChange(generateInvoiceNumber())}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md text-xs font-medium text-primary transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                    title="New auto generated number"
                  >
                    <RefreshCw className="size-3" />
                    Regenerate
                  </button>
                </div>
                <Input
                  {...field}
                  id={field.name}
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="INV-2026-0001"
                  autoComplete="off"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            control={control}
            name="status"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex min-h-4 items-center">
                  <FieldLabel htmlFor={field.name}>Status</FieldLabel>
                </div>
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={field.disabled}
                >
                  <SelectTrigger
                    id={field.name}
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                    className="h-9 w-full cursor-pointer"
                  >
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent> 
                    {STATUSES.map((status) => (
                      <SelectItem
                        key={status.value}
                        value={status.value}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`size-2.5 rounded-full ${status.color}`}
                          />
                          <span>{status.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>

        {/* 2. Issue Date + Due Date (2 columns) */}
        <FieldGroup className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          <Controller
            control={control}
            name="issueDate"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Issue Date</FieldLabel>
                <DatePickerTime
                  id={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  invalid={fieldState.invalid}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            control={control}
            name="dueDate"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Due Date</FieldLabel>
                <DatePickerTime
                  id={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  invalid={fieldState.invalid}
                  nullable
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>

        {/* 3. Currency */}
        <FieldGroup className="grid min-w-0 grid-cols-1 gap-4">
          <Controller
            control={control}
            name="currency"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Currency</FieldLabel>

                <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {CURRENCIES.map((currency) => {
                    const isSelected = field.value === currency.value;
                    return (
                      <button
                        key={currency.value}
                        type="button"
                        onClick={() => field.onChange(currency.value)}
                        onBlur={field.onBlur}
                        className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                          isSelected
                            ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20"
                            : "border-border bg-background hover:border-emerald-200 hover:bg-muted/50"
                        }`}
                      >
                        <div
                          className={`flex size-10 shrink-0 items-center justify-center rounded-lg text-lg font-bold ${
                            isSelected
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {currency.symbol}
                        </div>

                        <div className="flex flex-col">
                          <span
                            className={`text-sm font-semibold ${
                              isSelected
                                ? "text-emerald-900 dark:text-emerald-100"
                                : "text-foreground"
                            }`}
                          >
                            {currency.name}
                          </span>
                          <span
                            className={`text-xs ${
                              isSelected
                                ? "text-emerald-700 dark:text-emerald-300"
                                : "text-muted-foreground"
                            }`}
                          >
                            {currency.value}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>
      </CardContent>
    </Card>
  );
};

export default InvoiceDetails;