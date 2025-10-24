import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { orderStatusUpdateSchema } from "@/lib/validation/order.schema";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const order = await prisma.order.findUnique({
      where: { id: params.id },
      include: {
        customer: true,
        items: {
          include: {
            product: true
          }
        },
        statusHistory: {
          orderBy: { createdAt: "desc" }
        }
      }
    });
    
    if (!order) {
      return NextResponse.json({
        success: false,
        error: "Commande non trouvée"
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      order
    });
    
  } catch (error) {
    console.error("Order fetch error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la récupération de la commande"
    }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const validatedData = orderStatusUpdateSchema.parse(body);
    
    const order = await prisma.order.findUnique({
      where: { id: params.id }
    });
    
    if (!order) {
      return NextResponse.json({
        success: false,
        error: "Commande non trouvée"
      }, { status: 404 });
    }
    
    // Update order status
    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: {
        status: validatedData.status,
        trackingNumber: validatedData.trackingNumber,
        estimatedDelivery: validatedData.estimatedDelivery 
          ? new Date(validatedData.estimatedDelivery) 
          : undefined,
        deliveredAt: validatedData.status === "DELIVERED" 
          ? new Date() 
          : undefined,
      }
    });
    
    // Add status history entry
    await prisma.orderStatusHistory.create({
      data: {
        orderId: params.id,
        status: validatedData.status,
        notes: validatedData.notes
      }
    });
    
    return NextResponse.json({
      success: true,
      order: updatedOrder
    });
    
  } catch (error) {
    console.error("Order update error:", error);
    
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({
        success: false,
        error: "Données de mise à jour invalides",
        details: error.message
      }, { status: 400 });
    }
    
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la mise à jour de la commande"
    }, { status: 500 });
  }
}
