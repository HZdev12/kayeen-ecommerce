import { Resend } from "resend";
import { OrderConfirmationEmail } from "@/components/emails/order-confirmation";
import { AdminNewOrderEmail } from "@/components/emails/admin-new-order";

// Initialize Resend only if API key is available
const resend = process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "re_dummy_key_for_development" 
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export interface OrderEmailData {
  orderNumber: string;
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  totalAmount: number;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  deliveryAddress: string;
  city: string;
  estimatedDelivery?: Date;
}

export async function sendOrderConfirmationEmail(
  data: OrderEmailData,
  language: "fr" | "ar" = "fr"
) {
  if (!resend) {
    console.log("Email service not configured - skipping email send");
    return { success: true, data: null };
  }

  try {
    const { data: emailData, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || "noreply@kayeen.ma",
      to: data.customerEmail || "noreply@kayeen.ma",
      subject: language === "fr" 
        ? `Confirmation de commande #${data.orderNumber} - Kayeen`
        : `تأكيد الطلب #${data.orderNumber} - Kayeen`,
      react: OrderConfirmationEmail({ data, language }),
    });

    if (error) {
      console.error("Error sending order confirmation email:", error);
      return { success: false, error };
    }

    return { success: true, data: emailData };
  } catch (error) {
    console.error("Error sending order confirmation email:", error);
    return { success: false, error };
  }
}

export async function sendAdminNewOrderEmail(data: OrderEmailData) {
  if (!resend) {
    console.log("Email service not configured - skipping admin email send");
    return { success: true, data: null };
  }

  try {
    const { data: emailData, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || "noreply@kayeen.ma",
      to: process.env.ADMIN_EMAIL || "admin@kayeen.ma",
      subject: `Nouvelle commande #${data.orderNumber} - ${data.customerName}`,
      react: AdminNewOrderEmail({ data }),
    });

    if (error) {
      console.error("Error sending admin new order email:", error);
      return { success: false, error };
    }

    return { success: true, data: emailData };
  } catch (error) {
    console.error("Error sending admin new order email:", error);
    return { success: false, error };
  }
}

export async function sendOrderStatusUpdateEmail(
  data: OrderEmailData & { status: string; statusMessage: string },
  language: "fr" | "ar" = "fr"
) {
  if (!resend) {
    console.log("Email service not configured - skipping status update email send");
    return { success: true, data: null };
  }

  try {
    const statusSubjects = {
      fr: {
        CONFIRMED: "Commande confirmée",
        PROCESSING: "Commande en cours de préparation",
        SHIPPED: "Commande expédiée",
        DELIVERED: "Commande livrée",
        CANCELLED: "Commande annulée",
      },
      ar: {
        CONFIRMED: "تم تأكيد الطلب",
        PROCESSING: "الطلب قيد التحضير",
        SHIPPED: "تم شحن الطلب",
        DELIVERED: "تم تسليم الطلب",
        CANCELLED: "تم إلغاء الطلب",
      },
    };

    const { data: emailData, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || "noreply@kayeen.ma",
      to: data.customerEmail || "noreply@kayeen.ma",
      subject: `${statusSubjects[language][data.status as keyof typeof statusSubjects.fr]} #${data.orderNumber}`,
      react: OrderConfirmationEmail({ data, language, statusUpdate: true }),
    });

    if (error) {
      console.error("Error sending order status update email:", error);
      return { success: false, error };
    }

    return { success: true, data: emailData };
  } catch (error) {
    console.error("Error sending order status update email:", error);
    return { success: false, error };
  }
}
