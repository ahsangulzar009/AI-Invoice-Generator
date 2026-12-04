'use server'

import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { apiValidator } from "@/lib/middleware/apiValidator";
import { prisma } from "@/lib/prisma";
import { saveUpload } from "@/lib/fileHandle";
import { createBusinessProfileSchema, CreateBusinessProfileSchema } from "@/validators/businessProfile.validator";
import { idParser } from "@/lib/idParser";


export async function createBusinessProfileAction(body: CreateBusinessProfileSchema): Promise<CreateBusinessProfileResponse> {
  try {
    const currentUser = await getServerToken()
    if (!currentUser || currentUser.userId === null) return { success: false, message: 'Authentication required' }

    const existingProfile = await prisma.businessProfile.findUnique({
      where: { userId: currentUser.userId }
    })
    if (existingProfile) {
      return {
        success: false,
        message: 'Business profile already exists'
      }
    }

    const result = await apiValidator(body, createBusinessProfileSchema)
    if (!result.success) return result

    const data = result.data

    const [logoUrl, stampUrl, signatureUrl] = await Promise.all([
      data.logoUrl instanceof File ? saveUpload(data.logoUrl) : null,
      data.stampUrl instanceof File ? saveUpload(data.stampUrl) : null,
      data.signatureUrl instanceof File ? saveUpload(data.signatureUrl) : null
    ])

    const businessProfile = await prisma.businessProfile.create({
      data: {
        userId: currentUser.userId,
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
    })

    return {
      success: true,
      businessProfile: { ...businessProfile, id: idParser.encode(businessProfile.id) }
    };

  } catch (error) {
    return {
      success: false,
      message: "Failed to create business profile"
    };
  }
}


export type CreateBusinessProfileResponse = ApiResponse<{
  businessProfile: {
    id: string
    businessName: string
    email: string | null
    logoUrl: string | null
    stampUrl: string | null
    signatureUrl: string | null
  }
}>