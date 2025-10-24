import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    const isActive = searchParams.get("isActive") !== "false";
    
    const where: any = {};
    
    if (code) {
      where.code = code;
    }
    
    if (isActive) {
      where.isActive = true;
      where.OR = [
        { validUntil: null },
        { validUntil: { gte: new Date() } }
      ];
    }
    
    const promoCodes = await prisma.promoCode.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    
    return NextResponse.json({
      success: true,
      promoCodes
    });
    
  } catch (error) {
    console.error("Promo codes fetch error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la récupération des codes promo"
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const promoCode = await prisma.promoCode.create({
      data: {
        code: body.code,
        description: body.description,
        descriptionAr: body.descriptionAr,
        type: body.type,
        value: parseFloat(body.value),
        minOrderAmount: body.minOrderAmount ? parseFloat(body.minOrderAmount) : null,
        maxUses: body.maxUses ? parseInt(body.maxUses) : null,
        validFrom: body.validFrom ? new Date(body.validFrom) : new Date(),
        validUntil: body.validUntil ? new Date(body.validUntil) : null,
        isActive: body.isActive !== false,
      }
    });
    
    return NextResponse.json({
      success: true,
      promoCode
    }, { status: 201 });
    
  } catch (error) {
    console.error("Promo code creation error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la création du code promo"
    }, { status: 500 });
  }
}
