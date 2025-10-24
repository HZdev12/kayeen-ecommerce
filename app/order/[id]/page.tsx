import { prisma } from "@/lib/prisma";
import { OrderTrackingHeader } from "@/components/order-tracking/order-tracking-header";
import { OrderTrackingDetails } from "@/components/order-tracking/order-tracking-details";
import { OrderTrackingTimeline } from "@/components/order-tracking/order-tracking-timeline";
import { OrderTrackingSearch } from "@/components/order-tracking/order-tracking-search";
import { Card, CardContent } from "@/components/ui/card";
import { notFound } from "next/navigation";

export default async function OrderTrackingPage({
  params,
}: {
  params: { id: string };
}) {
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
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="p-8 text-center">
              <h1 className="text-2xl font-bold mb-4">Commande non trouvée</h1>
              <p className="text-muted-foreground mb-6">
                Cette commande n'existe pas ou a été supprimée.
              </p>
              <OrderTrackingSearch />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header avec numéro de commande et statut */}
          <OrderTrackingHeader order={order} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Détails de la commande */}
            <OrderTrackingDetails order={order} />

            {/* Timeline du statut */}
            <OrderTrackingTimeline statusHistory={order.statusHistory} />
          </div>

          {/* Recherche d'autres commandes */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Rechercher une autre commande</h3>
              <OrderTrackingSearch />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
