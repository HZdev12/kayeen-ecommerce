import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-helpers";
import { OrdersTable } from "@/components/admin/orders-table";
import { OrdersFilters } from "@/components/admin/orders-filters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Clock, CheckCircle, Truck } from "lucide-react";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: { status?: string; page?: string };
}) {
  await requireAuth();

  const page = parseInt(searchParams.page || "1");
  const limit = 10;
  const status = searchParams.status;

  const where = status ? { status } : {};

  const [orders, totalOrders, statusCounts] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        customer: true,
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.order.count({ where }),
    prisma.order.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const statusStats = {
    PENDING: statusCounts.find(s => s.status === "PENDING")?._count.status || 0,
    CONFIRMED: statusCounts.find(s => s.status === "CONFIRMED")?._count.status || 0,
    PROCESSING: statusCounts.find(s => s.status === "PROCESSING")?._count.status || 0,
    SHIPPED: statusCounts.find(s => s.status === "SHIPPED")?._count.status || 0,
    DELIVERED: statusCounts.find(s => s.status === "DELIVERED")?._count.status || 0,
    CANCELLED: statusCounts.find(s => s.status === "CANCELLED")?._count.status || 0,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestion des commandes</h1>
        <p className="text-muted-foreground">
          Gérez et suivez toutes les commandes de vos clients
        </p>
      </div>

      {/* Statistiques par statut */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">En attente</p>
                <p className="text-2xl font-bold">{statusStats.PENDING}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Confirmées</p>
                <p className="text-2xl font-bold">{statusStats.CONFIRMED}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">En traitement</p>
                <p className="text-2xl font-bold">{statusStats.PROCESSING}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-indigo-500" />
              <div>
                <p className="text-sm text-muted-foreground">Expédiées</p>
                <p className="text-2xl font-bold">{statusStats.SHIPPED}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Livrées</p>
                <p className="text-2xl font-bold">{statusStats.DELIVERED}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 bg-red-500 rounded-full" />
              <div>
                <p className="text-sm text-muted-foreground">Annulées</p>
                <p className="text-2xl font-bold">{statusStats.CANCELLED}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres */}
      <OrdersFilters currentStatus={status} />

      {/* Table des commandes */}
      <OrdersTable 
        orders={orders} 
        totalOrders={totalOrders}
        currentPage={page}
        limit={limit}
      />
    </div>
  );
}
