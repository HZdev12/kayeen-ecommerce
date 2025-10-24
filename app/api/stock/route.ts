import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lowStock = searchParams.get("lowStock") === "true";
    
    const where: any = {
      isActive: true
    };
    
    if (lowStock) {
      where.stock = {
        lte: prisma.product.fields.lowStockThreshold
      };
    }
    
    const products = await prisma.product.findMany({
      where,
      select: {
        id: true,
        name: true,
        sku: true,
        stock: true,
        lowStockThreshold: true,
        price: true,
        isActive: true,
      },
      orderBy: { stock: "asc" }
    });
    
    const stockStats = await prisma.product.aggregate({
      where: { isActive: true },
      _sum: { stock: true },
      _count: { id: true },
    });
    
    const lowStockCount = await prisma.product.count({
      where: {
        isActive: true,
        stock: {
          lte: prisma.product.fields.lowStockThreshold
        }
      }
    });
    
    return NextResponse.json({
      success: true,
      products,
      stats: {
        totalProducts: stockStats._count.id,
        totalStock: stockStats._sum.stock,
        lowStockCount,
        averageStock: stockStats._sum.stock && stockStats._count.id 
          ? Math.round(stockStats._sum.stock / stockStats._count.id) 
          : 0
      }
    });
    
  } catch (error) {
    console.error("Stock fetch error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la récupération du stock"
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, quantity, operation } = body;
    
    if (!productId || quantity === undefined || !operation) {
      return NextResponse.json({
        success: false,
        error: "Données manquantes"
      }, { status: 400 });
    }
    
    const product = await prisma.product.findUnique({
      where: { id: productId }
    });
    
    if (!product) {
      return NextResponse.json({
        success: false,
        error: "Produit non trouvé"
      }, { status: 404 });
    }
    
    let newStock = product.stock;
    
    switch (operation) {
      case "add":
        newStock = product.stock + quantity;
        break;
      case "subtract":
        newStock = Math.max(0, product.stock - quantity);
        break;
      case "set":
        newStock = Math.max(0, quantity);
        break;
      default:
        return NextResponse.json({
          success: false,
          error: "Opération invalide"
        }, { status: 400 });
    }
    
    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: { stock: newStock }
    });
    
    return NextResponse.json({
      success: true,
      product: updatedProduct,
      operation: {
        type: operation,
        quantity,
        previousStock: product.stock,
        newStock
      }
    });
    
  } catch (error) {
    console.error("Stock update error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la mise à jour du stock"
    }, { status: 500 });
  }
}
