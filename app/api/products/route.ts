import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search");
    const lowStock = searchParams.get("lowStock") === "true";
    
    const where: any = {
      isActive: true
    };
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } }
      ];
    }
    
    if (lowStock) {
      where.stock = {
        lte: prisma.product.fields.lowStockThreshold
      };
    }
    
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where })
    ]);
    
    return NextResponse.json({
      success: true,
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
    
  } catch (error) {
    console.error("Products fetch error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la récupération des produits"
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const product = await prisma.product.create({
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
    }, { status: 201 });
    
  } catch (error) {
    console.error("Product creation error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la création du produit"
    }, { status: 500 });
  }
}