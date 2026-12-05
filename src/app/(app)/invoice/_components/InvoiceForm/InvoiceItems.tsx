"use client";

import { Plus, ReceiptText, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { InvoiceFormValues } from "./index";
import { CreateInvoiceSchemaInput } from "@/validators/invoice.validator";

const EMPTY_ITEM = { description: "", qty: 1, unitPrice: 0 };

const trunc3 = (n: number) => Math.trunc((n + 1e-9) * 1000) / 1000;

const toNumber = (value: unknown) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

const InvoiceItems = () => {
  const { control, watch, setValue, formState } = useFormContext<CreateInvoiceSchemaInput>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const items = watch("items");
  const taxPercent = watch("taxPercent");
  const currency = watch("currency");

  const safeItems = Array.isArray(items) ? items : [];
  const rawSubtotal = safeItems.reduce(
    (sum, item) => sum + toNumber(item?.qty) * toNumber(item?.unitPrice),
    0,
  );
  const rawTax = (rawSubtotal * toNumber(taxPercent)) / 100;

  const totals = {
    subtotal: trunc3(rawSubtotal),
    tax: trunc3(rawTax),
    total: trunc3(rawSubtotal + rawTax),
  };

  useEffect(() => {
    setValue("subtotal", totals.subtotal, { shouldDirty: false });
    setValue("tax", totals.tax, { shouldDirty: false });
    setValue("total", totals.total, { shouldDirty: false });
  }, [totals.subtotal, totals.tax, totals.total, setValue]);

  const formatMoney = (amount: number) => {
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency ?? "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(amount);
    } catch {
      return `${currency ?? "USD"} ${amount.toFixed(2)}`;
    }
  };

  const itemsError = formState.errors.items;

  return (
    <Card className="w-full min-w-0">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <ReceiptText className="size-5 shrink-0 text-primary" />
          Items &amp; Services
        </CardTitle>
        <span className="shrink-0 rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
          Amounts in {currency ?? "USD"}
        </span>
      </CardHeader>

      <CardContent className="min-w-0 space-y-4">
        {/* ---------- rows ---------- */}
        <div className="space-y-3">
          {fields.map((field, index) => {
            const rowTotal =
              toNumber(items?.[index]?.qty) *
              toNumber(items?.[index]?.unitPrice);

            return (
              <div
                key={field.id}
                className="rounded-xl border bg-card/50 p-3 sm:p-4"
              >
                <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-12 sm:items-start">
                  {/* Description */}
                  <div className="min-w-0 sm:col-span-5">
                    <Controller
                      control={control}
                      name={`items.${index}.description`}
                      render={({ field: f, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={f.name}>Description</FieldLabel>
                          <Input
                            {...f}
                            id={f.name}
                            value={f.value ?? ""}
                            aria-invalid={fieldState.invalid}
                            placeholder="Item description"
                            autoComplete="off"
                          />
                          <FieldError errors={[fieldState.error]} />
                        </Field>
                      )}
                    />
                  </div>

                  {/* Qty */}
                  <div className="min-w-0 sm:col-span-2">
                    <Controller
                      control={control}
                      name={`items.${index}.qty`}
                      render={({ field: f, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={f.name}>Qty</FieldLabel>
                          <Input
                            id={f.name}
                            name={f.name}
                            ref={f.ref}
                            type="number"
                            inputMode="numeric"
                            step={1}
                            placeholder="1"
                            className="text-center"
                            value={f.value === undefined || f.value === null || f.value === 0 ? "" : String(f.value)}
                            aria-invalid={fieldState.invalid}
                            onChange={(e) => f.onChange(e.target.value)}
                            autoComplete="false"
                          />
                          <FieldError errors={[fieldState.error]} />
                        </Field>
                      )}
                    />
                  </div>

                  {/* Unit Price */}
                  <div className="min-w-0 sm:col-span-2">
                    <Controller
                      control={control}
                      name={`items.${index}.unitPrice`}
                      render={({ field: f, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={f.name}>Unit Price</FieldLabel>
                          <Input
                            id={f.name}
                            name={f.name}
                            ref={f.ref}
                            type="number"
                            inputMode="decimal"
                            step={0.01}
                            placeholder="0.00"
                            className="text-center"
                            value={f.value === undefined || f.value === null ? "" : String(f.value)}
                            aria-invalid={fieldState.invalid}
                            onChange={(e) => f.onChange(e.target.value)}
                            onBlur={f.onBlur}
                          />
                          <FieldError errors={[fieldState.error]} />
                        </Field>
                      )}
                    />
                  </div>

                  {/* Row total */}
                  <div className="flex min-w-0 flex-col gap-2 sm:col-span-2">
                    <span className="text-sm font-medium">Total</span>
                    <div className="flex h-9 items-center justify-end text-sm font-semibold tabular-nums">
                      {formatMoney(trunc3(rowTotal))}
                    </div>
                  </div>

                  {/* Remove */}
                  <div className="flex justify-end sm:col-span-1 sm:self-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="cursor-pointer text-muted-foreground hover:text-destructive"
                      onClick={() => remove(index)}
                      disabled={fields.length === 1}
                      aria-label={`Remove item ${index + 1}`}
                      title="Remove item"
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {itemsError?.root && (
          <Field data-invalid>
            <FieldError errors={[itemsError.root]} />
          </Field>
        )}

        <Button
          type="button"
          variant="outline"
          className="w-full cursor-pointer border-dashed border-primary"
          onClick={() => append({ ...EMPTY_ITEM })}
        >
          <Plus />
          Add Item
        </Button>

        {/* ---------- totals ---------- */}
        <div className="space-y-3 rounded-xl bg-muted/40 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium tabular-nums">
              {formatMoney(totals.subtotal)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Tax</span>
              <Controller
                control={control}
                name="taxPercent"
                render={({ field: f, fieldState }) => (
                  <>
                    <Input
                      id={f.name}
                      name={f.name}
                      ref={f.ref}
                      type="number"
                      inputMode="decimal"
                      placeholder="0"
                      className="h-8 w-20 bg-background text-center"
                      value={
                        f.value === undefined || f.value === null
                          ? ""
                          : String(f.value)
                      }
                      aria-invalid={fieldState.invalid}
                      onChange={(e) => f.onChange(e.target.value)}
                      onBlur={f.onBlur}
                    />
                    <span className="text-muted-foreground">%</span>
                    <FieldError errors={[fieldState.error]} />
                  </>
                )}
              />
            </div>
            <span className="font-medium tabular-nums">
              {formatMoney(totals.tax)}
            </span>
          </div>

          <div className="flex items-center justify-between border-t pt-3">
            <span className="text-sm font-semibold">Total</span>
            <span className="text-lg font-bold tabular-nums">
              {formatMoney(totals.total)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvoiceItems;