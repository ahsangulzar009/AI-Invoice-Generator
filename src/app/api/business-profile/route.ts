import { ApiResponse } from "@/ApiRespnse";
import { getServerToken } from "@/lib/getServerToken";
import { idParser } from "@/lib/idParser";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest) {
  try {
    const currentUser = await getServerToken()
    if (!currentUser || currentUser.userId === null) {
      return NextResponse.json<GetBusinessProfileResponse>(
        { success: false, message: 'Unauthurized' },
        { status: 401 }
      )
    }

    const businessProfile = await prisma.businessProfile.findUnique({
      where: { userId: currentUser.userId },
      select: {
        id: true,
        businessName: true,
        email: true,
        address: true,
        phone: true,
        taxId: true,
        logoUrl: true,
        stampUrl: true,
        signatureUrl: true,
        signatureName: true,
        signatureTitle: true,
        defaultTaxPercent: true
      }
    });

    if (!businessProfile) {
      return NextResponse.json<GetBusinessProfileResponse>(
        { success: false, message: "Business profile not found" },
        { status: 404 }
      );
    }

    return NextResponse.json<GetBusinessProfileResponse>(
      {
        success: true,
        businessProfile: {
          ...businessProfile,
          defaultTaxPercent: businessProfile.defaultTaxPercent.toString(),
          id: idParser.encode(businessProfile.id),
        },
      },
      { status: 200 }
    );

  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}


export type GetBusinessProfileResponse = ApiResponse<{
  businessProfile: {
    id: string;
    businessName: string;
    email: string | null;
    address: string | null;
    phone: string | null;
    taxId: string | null;
    logoUrl: string | null;
    stampUrl: string | null;
    signatureUrl: string | null;
    signatureName: string | null;
    signatureTitle: string | null;
    defaultTaxPercent: string
  } 
}>;