"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Package } from "lucide-react";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  stock: number;
  lowStockThreshold: number;
  sku: string;
}

interface LowStockAlertProps {
  products: Product[];
}

export function LowStockAlert({ products }: LowStockAlertProps) {
  if (products.length === 0) return null;

  return (
    <Card className="border-yellow-200 bg-yellow-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yellow-800">
          <AlertTriangle className="h-5 w-5" />
          Stock faible
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <p className="text-sm text-yellow-700">
            {products.length} produit{products.length > 1 ? "s" : ""} avec un stock faible
          </p>
          <div className="space-y-2">
            {products.slice(0, 3).map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-3 bg-white rounded-lg border border-yellow-200"
              >
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="destructive">
                    {product.stock} restant{product.stock > 1 ? "s" : ""}
                  </Badge>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/admin/products">
                      <Package className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
          {products.length > 3 && (
            <p className="text-sm text-yellow-700">
              +{products.length - 3} autre{products.length - 3 > 1 ? "s" : ""} produit{products.length - 3 > 1 ? "s" : ""}
            </p>
          )}
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/products">
              Gérer le stock
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
