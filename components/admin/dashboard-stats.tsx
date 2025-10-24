"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  DollarSign,
  Users,
  Clock,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

interface DashboardStatsProps {
  stats: {
    totalOrders: number;
    totalRevenue: number;
    totalCustomers: number;
    pendingOrders: number;
    lowStockCount: number;
  };
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const statCards = [
    {
      title: "Commandes totales",
      value: stats.totalOrders.toLocaleString(),
      icon: ShoppingCart,
      change: "+12%",
      changeType: "positive" as const,
    },
    {
      title: "Chiffre d'affaires",
      value: `${stats.totalRevenue.toLocaleString()} DH`,
      icon: DollarSign,
      change: "+8%",
      changeType: "positive" as const,
    },
    {
      title: "Clients",
      value: stats.totalCustomers.toLocaleString(),
      icon: Users,
      change: "+5%",
      changeType: "positive" as const,
    },
    {
      title: "En attente",
      value: stats.pendingOrders.toString(),
      icon: Clock,
      change: stats.pendingOrders > 0 ? "Action requise" : "A jour",
      changeType: stats.pendingOrders > 0 ? "negative" as const : "neutral" as const,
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
              {stat.changeType === "positive" && (
                <TrendingUp className="h-3 w-3 text-green-500" />
              )}
              {stat.changeType === "negative" && (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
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
