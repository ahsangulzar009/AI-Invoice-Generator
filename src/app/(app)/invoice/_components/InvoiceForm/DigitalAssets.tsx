"use client";

import { PenTool } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";

import ImageUpload from "@/components/ImageUpload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { InvoiceFormValues, InvoiceServerImages } from "./index";

type Props = {
  /** Business profile se aayi already-uploaded images (preview ke liye) */
  serverImages?: InvoiceServerImages;
};

const DigitalAssets = ({ serverImages }: Props) => {
  const { control } = useFormContext<InvoiceFormValues>();

  return (
    <Card className="w-full min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <PenTool className="size-5 shrink-0 text-primary" />
          Branding &amp; Digital Assets
        </CardTitle>
      </CardHeader>

      <CardContent className="min-w-0">
        <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: logo + stamp */}
          <div className="space-y-6">
            <ImageUpload
              name="logoUrl"
              label="Company Logo"
              hint="PNG, JPG or WEBP up to 4MB"
              serverUrl={serverImages?.logoUrl ?? null}
            />

            <ImageUpload
              name="stampUrl"
              label="Digital Stamp"
              hint="PNG with transparent background"
              serverUrl={serverImages?.stampUrl ?? null}
            />
          </div>

          {/* Right: signature + owner details */}
          <FieldGroup className="space-y-6">
            <ImageUpload
              name="signatureUrl"
              label="Digital Signature"
              hint="PNG with transparent background"
              serverUrl={serverImages?.signatureUrl ?? null}
            />

            <Controller
              control={control}
              name="signatureName"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Signature Owner Name
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    value={field.value ?? ""}
                    aria-invalid={fieldState.invalid}
                    placeholder="John Doe"
                    autoComplete="name"
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <Controller
              control={control}
              name="signatureTitle"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Signature Title / Designation
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    value={field.value ?? ""}
                    aria-invalid={fieldState.invalid}
                    placeholder="Director / CEO"
                    autoComplete="organization-title"
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </FieldGroup>
        </div>
      </CardContent>
    </Card>
  );
};

export default DigitalAssets;