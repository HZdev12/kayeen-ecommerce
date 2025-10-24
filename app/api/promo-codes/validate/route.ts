import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, orderAmount } = body;
    
    if (!code) {
      return NextResponse.json({
        success: false,
        error: "Code promo requis"
      }, { status: 400 });
    }
    
    const promoCode = await prisma.promoCode.findUnique({
      where: { code }
    });
    
    if (!promoCode) {
      return NextResponse.json({
        success: false,
        error: "Code promo invalide"
      }, { status: 404 });
    }
    
    // Vérifier si le code est actif
    if (!promoCode.isActive) {
      return NextResponse.json({
        success: false,
        error: "Code promo inactif"
      }, { status: 400 });
    }
    
    // Vérifier la date de validité
    const now = new Date();
    if (promoCode.validFrom && now < promoCode.validFrom) {
      return NextResponse.json({
        success: false,
        error: "Code promo pas encore valide"
      }, { status: 400 });
    }
    
    if (promoCode.validUntil && now > promoCode.validUntil) {
      return NextResponse.json({
        success: false,
        error: "Code promo expiré"
      }, { status: 400 });
    }
    
    // Vérifier le montant minimum de commande
    if (promoCode.minOrderAmount && orderAmount < promoCode.minOrderAmount) {
      return NextResponse.json({
        success: false,
        error: `Montant minimum de ${promoCode.minOrderAmount} DH requis`
      }, { status: 400 });
    }
    
    // Vérifier le nombre d'utilisations
    if (promoCode.maxUses && promoCode.usedCount >= promoCode.maxUses) {
      return NextResponse.json({
        success: false,
        error: "Code promo épuisé"
      }, { status: 400 });
    }
    
    // Calculer la réduction
    let discount = 0;
    if (promoCode.type === "PERCENTAGE") {
      discount = (orderAmount * promoCode.value) / 100;
    } else if (promoCode.type === "FIXED_AMOUNT") {
      discount = Math.min(promoCode.value, orderAmount);
    }
    
    return NextResponse.json({
      success: true,
      promoCode: {
        id: promoCode.id,
        code: promoCode.code,
        type: promoCode.type,
        value: promoCode.value,
        discount: discount,
        description: promoCode.description,
        descriptionAr: promoCode.descriptionAr,
      }
    });
    
  } catch (error) {
    console.error("Promo code validation error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la validation du code promo"
    }, { status: 500 });
  }
}
