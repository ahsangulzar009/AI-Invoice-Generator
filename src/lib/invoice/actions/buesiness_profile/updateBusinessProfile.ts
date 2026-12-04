'use server'

import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { apiValidator } from "@/lib/middleware/apiValidator";
import { prisma } from "@/lib/prisma";
import { deleteUpload, saveUpload } from "@/lib/fileHandle";
import { UpdateBusinessProfileSchema, updateBusinessProfileSchema } from "@/validators/businessProfile.validator";
import { idParser } from "@/lib/idParser";

export async function updateBusinessProfileAction(
  body: UpdateBusinessProfileSchema
): Promise<UpdateBusinessProfileResponse> {
  try {
    const currentUser = await getServerToken();

    if (!currentUser || currentUser.userId === null) {
      return {
        success: false,
        message: 'Authentication required'
      };
    }

    const result = await apiValidator(body, updateBusinessProfileSchema);
    if (!result.success) return result;

    const data = result.data;

    const existingProfile = await prisma.businessProfile.findUnique({
      where: {
        userId: currentUser.userId
      }
    });

    if (!existingProfile) {
      return {
        success: false,
        message: 'Business profile not found'
      };
    }

    const [logoUrl, stampUrl, signatureUrl] = await Promise.all([
      data.logoUrl instanceof File ? saveUpload(data.logoUrl) : undefined,
      data.stampUrl instanceof File ? saveUpload(data.stampUrl) : undefined,
      data.signatureUrl instanceof File ? saveUpload(data.signatureUrl) : undefined
    ]);

    await Promise.all([
      logoUrl && existingProfile.logoUrl
        ? deleteUpload(existingProfile.logoUrl)
        : Promise.resolve(),

      stampUrl && existingProfile.stampUrl
        ? deleteUpload(existingProfile.stampUrl)
        : Promise.resolve(),

      signatureUrl && existingProfile.signatureUrl
        ? deleteUpload(existingProfile.signatureUrl)
        : Promise.resolve()
    ]);

    const updatedBusinessProfile = await prisma.businessProfile.update({
      where: {
        userId: currentUser.userId
      },
      data: {
        businessName: data.businessName,
        email: data.email,
        address: data.address,
        phone: data.phone,
        taxId: data.taxId,

        logoUrl,
        stampUrl,
        signatureUrl,

        signatureName: data.signatureName,
        signatureTitle: data.signatureTitle,
        defaultTaxPercent: data.defaultTaxPercent
      },
      select: {
        id: true,
        businessName: true,
        email: true,
        logoUrl: true,
        stampUrl: true,
        signatureUrl: true
      }
    });

    return {
      success: true,
      businessProfile: {...updatedBusinessProfile, id: idParser.encode(updatedBusinessProfile.id)}
    };

  } catch (error) {
    return {
      success: false,
      message: 'Failed to update business profile'
    };
  }
}


export type UpdateBusinessProfileResponse = ApiResponse<{
  businessProfile: {
    id: string;
    businessName: string;
    email: string | null;
    logoUrl: string | null;
    stampUrl: string | null;
    signatureUrl: string | null;
  }
}>;