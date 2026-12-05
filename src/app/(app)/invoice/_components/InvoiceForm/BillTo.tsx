"use client";

import { UserRound } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { InvoiceFormValues } from "./index";

const BillTo = () => {
  const { control } = useFormContext<InvoiceFormValues>();

  return (
    <Card className="w-full min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <UserRound className="size-5 shrink-0 text-primary" />
          Bill To
        </CardTitle>
      </CardHeader>

      <CardContent className="min-w-0">
        <FieldGroup className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {/* Client Name */}
          <Controller
            control={control}
            name="clientName"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Client Name</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="Client / Company Name"
                  autoComplete="name"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Client Email */}
          <Controller
            control={control}
            name="clientEmail"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Client Email</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="email"
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="client@example.com"
                  autoComplete="email"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Client Address */}
          <Controller
            control={control}
            name="clientAddress"
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="md:col-span-2"
              >
                <FieldLabel htmlFor={field.name}>Client Address</FieldLabel>
                <Textarea
                  id={field.name}
                  name={field.name}
                  ref={field.ref}
                  rows={3}
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="Street, City, State, ZIP"
                  onChange={(e) => field.onChange(e.target.value)}
                  onBlur={field.onBlur}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Client Phone */}
          <Controller
            control={control}
            name="clientPhone"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Client Phone</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="tel"
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="+1 (555) 123-4567"
                  autoComplete="tel"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>
      </CardContent>
    </Card>
  );
};

export default BillTo;