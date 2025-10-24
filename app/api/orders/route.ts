import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { orderSchema } from "@/lib/validation/order.schema";
import { sendOrderConfirmationEmail, sendAdminNewOrderEmail } from "@/lib/email";
import { nanoid } from "nanoid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = orderSchema.parse(body);
    
    // Generate unique order number
    const orderNumber = `KY-${Date.now()}-${nanoid(6).toUpperCase()}`;
    
    // Calculate totals
    const subtotal = validatedData.items.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    );
    
    // TODO: Apply promo code logic if provided
    const discount = 0; // Will be implemented later
    const shippingCost = 0; // Free shipping for now
    const totalAmount = subtotal - discount + shippingCost;
    
    // Create customer or find existing one
    let customer = await prisma.customer.findUnique({
      where: { phone: validatedData.customer.phone }
    });
    
    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          fullName: validatedData.customer.fullName,
          phone: validatedData.customer.phone,
          email: validatedData.customer.email || null,
          address: validatedData.customer.address,
          city: validatedData.customer.city,
        }
      });
    } else {
      // Update customer info if changed
      customer = await prisma.customer.update({
        where: { id: customer.id },
        data: {
          fullName: validatedData.customer.fullName,
          email: validatedData.customer.email || null,
          address: validatedData.customer.address,
          city: validatedData.customer.city,
        }
      });
    }
    
    // Create the order
    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerId: customer.id,
        totalAmount,
        subtotal,
        discount,
        shippingCost,
        paymentMethod: validatedData.paymentMethod,
        notes: validatedData.notes,
        items: {
          create: validatedData.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          }))
        },
        statusHistory: {
          create: {
            status: "PENDING",
            notes: "Commande créée"
          }
        }
      },
      include: {
        customer: true,
        items: {
          include: {
            product: true
          }
        }
      }
    });
    
    // Update product stock
    for (const item of validatedData.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity
          }
        }
      });
    }

    // Send confirmation emails
    try {
      const emailData = {
        orderNumber: order.orderNumber,
        customerName: order.customer.fullName,
        customerEmail: order.customer.email,
        customerPhone: order.customer.phone,
        totalAmount: order.totalAmount,
        items: order.items.map(item => ({
          name: item.product.name,
          quantity: item.quantity,
          price: item.price,
        })),
        deliveryAddress: order.customer.address,
        city: order.customer.city,
      };

      // Send confirmation email to customer (French)
      await sendOrderConfirmationEmail(emailData, "fr");
      
      // Send notification to admin
      await sendAdminNewOrderEmail(emailData);
    } catch (emailError) {
      console.error("Error sending emails:", emailError);
      // Don't fail the order creation if email fails
    }
    
    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
        totalAmount: order.totalAmount,
        customer: {
          fullName: order.customer.fullName,
          phone: order.customer.phone,
          email: order.customer.email,
        }
      }
    }, { status: 201 });
    
  } catch (error) {
    console.error("Order creation error:", error);
    
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({
        success: false,
        error: "Données de commande invalides",
        details: error.message
      }, { status: 400 });
    }
    
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la création de la commande"
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const status = searchParams.get("status");
    
    const where = status ? { status } : {};
    
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          customer: true,
          items: {
            include: {
              product: true
            }
          }
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.order.count({ where })
    ]);
    
    return NextResponse.json({
      success: true,
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
    
  } catch (error) {
    console.error("Orders fetch error:", error);
    return NextResponse.json({
      success: false,
      error: "Erreur lors de la récupération des commandes"
    }, { status: 500 });
  }
}
