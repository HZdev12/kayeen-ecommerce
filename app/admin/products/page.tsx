import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-helpers";
import { ProductsTable } from "@/components/admin/products-table";
import { ProductsFilters } from "@/components/admin/products-filters";
import { StockStats } from "@/components/admin/stock-stats";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Package, AlertTriangle, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: { search?: string; lowStock?: string; page?: string };
}) {
  await requireAuth();

  const page = parseInt(searchParams.page || "1");
  const limit = 10;
  const search = searchParams.search;
  const lowStock = searchParams.lowStock === "true";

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

  const [products, totalProducts, stockStats] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
    prisma.product.aggregate({
      where: { isActive: true },
      _sum: { stock: true },
      _count: { id: true },
    }),
  ]);

  const lowStockCount = await prisma.product.count({
    where: {
      isActive: true,
      stock: {
        lte: prisma.product.fields.lowStockThreshold
      }
    }
  });

  const stats = {
    totalProducts: stockStats._count.id,
    totalStock: stockStats._sum.stock || 0,
    lowStockCount,
    averageStock: stockStats._sum.stock && stockStats._count.id 
      ? Math.round(stockStats._sum.stock / stockStats._count.id) 
      : 0
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestion des produits</h1>
          <p className="text-muted-foreground">
            Gérez votre inventaire et vos produits
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/products/new">
            <Plus className="h-4 w-4 mr-2" />
            Nouveau produit
          </Link>
        </Button>
      </div>

      {/* Statistiques du stock */}
      <StockStats stats={stats} />

      {/* Alertes de stock faible */}
      {lowStockCount > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-yellow-800">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-semibold">
                {lowStockCount} produit{lowStockCount > 1 ? "s" : ""} avec un stock faible
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filtres */}
      <ProductsFilters 
        currentSearch={search} 
        currentLowStock={lowStock} 
      />

      {/* Table des produits */}
      <ProductsTable 
        products={products} 
        totalProducts={totalProducts}
        currentPage={page}
        limit={limit}
      />
    </div>
  );
}
