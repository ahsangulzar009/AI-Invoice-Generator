'use client'

import { Button } from '@/components/ui/button';
import { GetBusinessProfileResponse } from '@/lib/invoice';
import { invoiceApi } from '@/lib/invoiceApiCall';
import { createBusinessProfileSchema, CreateBusinessProfileSchema, CreateBusinessProfileSchemaInput } from '@/validators/businessProfile.validator';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Save } from 'lucide-react';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import BusinessInformation from './BusinessInformation';
import Branding from './Branding';
import DigitalAsset from './DigitalAssets';


type BusinessProfileData = Extract<GetBusinessProfileResponse, { success: true }>["businessProfile"]

export type ServerImages = {
  logoUrl: string | null;
  stampUrl: string | null;
  signatureUrl: string | null;
};
const EMPTY_FORM: CreateBusinessProfileSchemaInput = {
  businessName: "",
  email: "",
  address: "",
  phone: "",
  taxId: "",
  logoUrl: null,
  stampUrl: null,
  signatureUrl: null,
  signatureName: "",
  signatureTitle: "",
  defaultTaxPercent: "",
};

const toFormValues = (p: BusinessProfileData | null): CreateBusinessProfileSchemaInput =>
  p
    ? {
      businessName: p.businessName,
      email: p.email ?? "",
      address: p.address ?? "",
      phone: p.phone ?? "",
      taxId: p.taxId ?? "",
      logoUrl: null,
      stampUrl: null,
      signatureUrl: null,
      signatureName: p.signatureName ?? "",
      signatureTitle: p.signatureTitle ?? "",
      defaultTaxPercent: p.defaultTaxPercent,
    }
    : EMPTY_FORM

type Props = { profile: BusinessProfileData | null };

const BusinessProfile = ({ profile }: Props) => {
  const [hasProfile, setHasProfile] = useState(!!profile);
  const [serverImages, setServerImages] = useState<ServerImages>({
    logoUrl: profile?.logoUrl ?? null,
    stampUrl: profile?.stampUrl ?? null,
    signatureUrl: profile?.signatureUrl ?? null,
  });


  const methods = useForm<CreateBusinessProfileSchemaInput, unknown, CreateBusinessProfileSchema>({
    resolver: zodResolver(createBusinessProfileSchema),
    defaultValues: toFormValues(profile),
    mode: "onTouched"
  })
  const { isSubmitting } = methods.formState;

  const onSubmit = async (values: CreateBusinessProfileSchema) => {
    const { data } = hasProfile
      ? await invoiceApi.updateBusinessProfile(values)
      : await invoiceApi.createBusinessProfile(values);

    if (!data || !data.success) {
      toast.error(data?.message ?? "Something went wrong");
      return;
    }

    const saved = data.businessProfile;

    setHasProfile(true);
    setServerImages({
      logoUrl: saved.logoUrl,
      stampUrl: saved.stampUrl,
      signatureUrl: saved.signatureUrl,
    });
    methods.reset({ ...values, logoUrl: null, stampUrl: null, signatureUrl: null });
    toast.success("Profile saved successfully");
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          Business Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Configure your company details, branding assets and invoice defaults
        </p>
      </div>

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-5 sm:space-y-6"
          noValidate
        >
          <BusinessInformation />
          <Branding serverImages={serverImages} />
          <DigitalAsset serverImages={serverImages} />

          <div className="flex justify-end pb-6">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 w-full cursor-pointer text-sm sm:w-48"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Save />
              )}
              {isSubmitting ? "Saving..." : "Save Profile"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}

export default BusinessProfile