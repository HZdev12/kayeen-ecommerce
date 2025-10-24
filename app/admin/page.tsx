import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-helpers";
import { DashboardStats } from "@/components/admin/dashboard-stats";
import { RecentOrders } from "@/components/admin/recent-orders";
import { SalesChart } from "@/components/admin/sales-chart";
import { LowStockAlert } from "@/components/admin/low-stock-alert";

export default async function AdminDashboard() {
  await requireAuth();

  // Récupérer les statistiques
  const [
    totalOrders,
    totalRevenue,
    totalCustomers,
    pendingOrders,
    lowStockProducts,
    recentOrders,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { totalAmount: true },
    }),
    prisma.customer.count(),
    prisma.order.count({
      where: { status: "PENDING" },
    }),
    prisma.product.findMany({
      where: {
        stock: {
          lte: prisma.product.fields.lowStockThreshold,
        },
        isActive: true,
      },
    }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        customer: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    }),
  ]);

  const stats = {
    totalOrders,
    totalRevenue: totalRevenue._sum.totalAmount || 0,
    totalCustomers,
    pendingOrders,
    lowStockCount: lowStockProducts.length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Vue d'ensemble de votre activité e-commerce
        </p>
      </div>

      {/* Statistiques principales */}
      <DashboardStats stats={stats} />

      {/* Alertes */}
      {stats.pendingOrders > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="font-semibold text-yellow-800">
              {stats.pendingOrders} commande{stats.pendingOrders > 1 ? "s" : ""} en attente de traitement
            </span>
          </div>
        </div>
      )}

      {stats.lowStockCount > 0 && (
        <LowStockAlert products={lowStockProducts} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique des ventes */}
        <SalesChart />

        {/* Commandes récentes */}
        <RecentOrders orders={recentOrders} />
      </div>
    </div>
  );
}
