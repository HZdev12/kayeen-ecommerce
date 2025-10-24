"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

// Données simulées pour le graphique
const salesData = [
  { month: "Jan", sales: 12000 },
  { month: "Fév", sales: 15000 },
  { month: "Mar", sales: 18000 },
  { month: "Avr", sales: 14000 },
  { month: "Mai", sales: 22000 },
  { month: "Juin", sales: 25000 },
];

export function SalesChart() {
  const maxSales = Math.max(...salesData.map(d => d.sales));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Évolution des ventes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Graphique simple en barres */}
          <div className="flex items-end justify-between h-48 gap-2">
            {salesData.map((data, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div
                  className="w-full bg-accent rounded-t-sm transition-all hover:bg-accent/80"
                  style={{
                    height: `${(data.sales / maxSales) * 100}%`,
                    minHeight: "20px",
                  }}
                />
                <div className="mt-2 text-xs text-muted-foreground">
                  {data.month}
                </div>
                <div className="text-xs font-medium">
                  {data.sales.toLocaleString()} DH
                </div>
              </div>
            ))}
          </div>

          {/* Statistiques du mois */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <p className="text-sm text-muted-foreground">Ce mois</p>
              <p className="text-2xl font-bold">25,000 DH</p>
              <p className="text-xs text-green-600">+15% vs mois dernier</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Moyenne mensuelle</p>
              <p className="text-2xl font-bold">17,500 DH</p>
              <p className="text-xs text-muted-foreground">6 derniers mois</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
