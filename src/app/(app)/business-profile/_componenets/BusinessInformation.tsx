import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CreateBusinessProfileSchema } from '@/validators/businessProfile.validator';
import { Building2 } from 'lucide-react';
import { Controller, useFormContext } from 'react-hook-form';

const BusinessInformation = () => {
  const { control } = useFormContext<CreateBusinessProfileSchema>();

  return (
    <Card className="w-full min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Building2 className="size-5 shrink-0 text-primary" />
          Business Information
        </CardTitle>
      </CardHeader>

      <CardContent className="min-w-0">
        <FieldGroup className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          <Controller
            control={control}
            name="businessName"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Business Name</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your business name"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            control={control}
            name="email"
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
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            control={control}
            name="address"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="md:col-span-2">
                <FieldLabel htmlFor={field.name}>Address</FieldLabel>
                <Textarea
                  {...field}
                  id={field.name}
                  rows={3}
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your business address"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            control={control}
            name="phone"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  placeholder="+17122235638"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            control={control}
            name="taxId"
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
  )
}

export default BusinessInformation