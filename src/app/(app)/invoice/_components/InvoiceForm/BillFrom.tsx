"use client";

import { Building2 } from "lucide-react";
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
import { CreateInvoiceSchemaInput } from "@/validators/invoice.validator";


const BillFrom = () => {
  const { control } = useFormContext<CreateInvoiceSchemaInput>();

  return (
    <Card className="w-full min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Building2 className="size-5 shrink-0 text-primary" />
          Bill From
        </CardTitle>
      </CardHeader>

      <CardContent className="min-w-0">
        <FieldGroup className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {/* Business Name */}
          <Controller
            control={control}
            name="fromBusinessName"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Business Name</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="Your Business Name"
                  autoComplete="organization"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Business Email */}
          <Controller
            control={control}
            name="fromEmail"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="email"
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="business@example.com"
                  autoComplete="email"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Business Address */}
          <Controller
            control={control}
            name="fromAddress"
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="md:col-span-2"
              >
                <FieldLabel htmlFor={field.name}>Address</FieldLabel>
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

          {/* Business Phone */}
          <Controller
            control={control}
            name="fromPhone"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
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

          {/* Tax ID */}
          <Controller
            control={control}
            name="fromTaxId"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Tax ID (EIN/VAT)</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="12-3456789 (US EIN) or GB123456789 (EU VAT)"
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

export default BillFrom;