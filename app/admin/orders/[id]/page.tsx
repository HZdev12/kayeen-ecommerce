import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-helpers";
import { OrderDetails } from "@/components/admin/order-details";
import { OrderStatusUpdate } from "@/components/admin/order-status-update";
import { OrderTimeline } from "@/components/admin/order-timeline";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  await requireAuth();

  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: {
      customer: true,
      items: {
        include: {
          product: true,
        },
      },
      statusHistory: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!order) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Commande non trouvée</h1>
        <p className="text-muted-foreground mb-6">
          Cette commande n'existe pas ou a été supprimée.
        </p>
        <Button asChild>
          <Link href="/admin/orders">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux commandes
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/admin/orders">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Commande #{order.orderNumber}</h1>
          <p className="text-muted-foreground">
            Créée le {new Date(order.createdAt).toLocaleDateString("fr-FR")}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Détails de la commande */}
        <div className="lg:col-span-2 space-y-6">
          <OrderDetails order={order} />
          <OrderTimeline statusHistory={order.statusHistory} />
        </div>

        {/* Actions et mise à jour du statut */}
        <div className="space-y-6">
          <OrderStatusUpdate order={order} />
        </div>
      </div>
    </div>
  );
}
