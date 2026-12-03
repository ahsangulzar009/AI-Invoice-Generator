"use client";

import { Controller, useFormContext } from "react-hook-form";
import { PenTool } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { CreateBusinessProfileSchema } from "@/validators/businessProfile.validator";
import type { ServerImages } from "./index";
import ImageUpload from "@/components/ImageUpload";


type Props = { serverImages: ServerImages };

const DigitalAsset = ({ serverImages }: Props) => {
  const { control } = useFormContext<CreateBusinessProfileSchema>();

  return (
    <Card className="w-full min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <PenTool className="h-5 w-5 shrink-0 text-primary" />
          Digital Assets
        </CardTitle>
      </CardHeader>

      <CardContent className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
        <ImageUpload
          name="stampUrl"
          label="Digital Stamp"
          hint="PNG with transparent background"
          serverUrl={serverImages.stampUrl}
        />

        <FieldGroup>
          <ImageUpload
            name="signatureUrl"
            label="Digital Signature"
            hint="PNG with transparent background"
            serverUrl={serverImages.signatureUrl}
          />

          <Controller
            control={control}
            name="signatureName"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Signature Owner Name</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="John Doe"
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

export default DigitalAsset;