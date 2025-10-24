import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
    });
    
    if (!product) {
      return NextResponse.json({
        success: false,
        error: "Produit non trouvé"
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      product
    });
    
  } catch (error) {
    console.error("Product fetch error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la récupération du produit"
    }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    
    const product = await prisma.product.update({
      where: { id: params.id },
      data: {
        name: body.name,
        nameAr: body.nameAr,
        description: body.description,
        descriptionAr: body.descriptionAr,
        price: parseFloat(body.price),
        originalPrice: body.originalPrice ? parseFloat(body.originalPrice) : null,
        sku: body.sku,
        stock: parseInt(body.stock),
        lowStockThreshold: parseInt(body.lowStockThreshold),
        images: JSON.stringify(body.images || []),
        weight: body.weight ? parseFloat(body.weight) : null,
        dimensions: body.dimensions,
        isActive: body.isActive !== false,
      }
    });
    
    return NextResponse.json({
      success: true,
      product
    });
    
  } catch (error) {
    console.error("Product update error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la mise à jour du produit"
    }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.product.update({
      where: { id: params.id },
      data: { isActive: false }
    });
    
    return NextResponse.json({
      success: true,
      message: "Produit désactivé avec succès"
    });
    
  } catch (error) {
    console.error("Product deletion error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la suppression du produit"
    }, { status: 500 });
  }
}
