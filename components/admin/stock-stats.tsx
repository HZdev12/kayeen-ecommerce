"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, AlertTriangle, TrendingUp, BarChart3 } from "lucide-react";

interface StockStatsProps {
  stats: {
    totalProducts: number;
    totalStock: number;
    lowStockCount: number;
    averageStock: number;
  };
}

export function StockStats({ stats }: StockStatsProps) {
  const statCards = [
    {
      title: "Produits actifs",
      value: stats.totalProducts.toLocaleString(),
      icon: Package,
      change: "+2 ce mois",
      changeType: "positive" as const,
    },
    {
      title: "Stock total",
      value: stats.totalStock.toLocaleString(),
      icon: BarChart3,
      change: "+15%",
      changeType: "positive" as const,
    },
    {
      title: "Stock moyen",
      value: stats.averageStock.toString(),
      icon: TrendingUp,
      change: "Par produit",
      changeType: "neutral" as const,
    },
    {
      title: "Stock faible",
      value: stats.lowStockCount.toString(),
      icon: AlertTriangle,
      change: stats.lowStockCount > 0 ? "Action requise" : "Tout va bien",
      changeType: stats.lowStockCount > 0 ? "negative" as const : "positive" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center gap-1 mt-2">
              <span
                className={`text-xs ${
                  stat.changeType === "positive"
                    ? "text-green-600"
                    : stat.changeType === "negative"
                    ? "text-red-600"
                    : "text-muted-foreground"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
