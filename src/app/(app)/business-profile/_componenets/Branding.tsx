"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Palette } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import ImageUpload from "@/components/ImageUpload";
import type { CreateBusinessProfileSchema } from "@/validators/businessProfile.validator";
import type { ServerImages } from "./index";

type Props = { serverImages: ServerImages };

const Branding = ({ serverImages }: Props) => {
  const { control } = useFormContext<CreateBusinessProfileSchema>();

  return (
    <Card className="w-full min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Palette className="h-5 w-5 shrink-0 text-primary" />
          Branding & Default
        </CardTitle>
      </CardHeader>

      <CardContent className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">

        <ImageUpload
          name="logoUrl"
          label="Company Logo"
          hint="PNG, JPG or WEBP up to 4MB"
          serverUrl={serverImages.logoUrl}
        />


        <div className="space-y-4">
          <h3 className="text-lg font-medium">Tax Setting</h3>

          <Controller
            control={control}
            name="defaultTaxPercent"
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="min-w-0 rounded-2xl border border-blue-100 bg-linear-to-br from-blue-50 to-indigo-50 p-4 sm:p-6"
              >
                <FieldLabel htmlFor={field.name}>
                  Default Tax Percentage
                </FieldLabel>

                <div className="flex items-center gap-3">
                  <Input
                    id={field.name}
                    name={field.name}
                    ref={field.ref}
                    type="number"
                    className="w-28 bg-white text-center"
                    value={field.value === 0 ? "" : field.value}
                    placeholder="0.00"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => field.onChange(e.target.value)}
                  />
                  <span className="text-2xl font-bold text-muted-foreground">
                    %
                  </span>
                </div>

                <FieldDescription className="text-xs">
                  This tax rate will be prefixed in new invoices. You can adjust
                  it per invoice as needed.
                </FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default Branding;