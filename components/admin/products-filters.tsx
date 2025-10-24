"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, Download, AlertTriangle } from "lucide-react";

interface ProductsFiltersProps {
  currentSearch?: string;
  currentLowStock?: boolean;
}

export function ProductsFilters({ currentSearch, currentLowStock }: ProductsFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(currentSearch || "");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchTerm) {
      params.set("search", searchTerm);
    } else {
      params.delete("search");
    }
    params.delete("page");
    router.push(`/admin/products?${params.toString()}`);
  };

  const handleLowStockFilter = () => {
    const params = new URLSearchParams(searchParams);
    if (currentLowStock) {
      params.delete("lowStock");
    } else {
      params.set("lowStock", "true");
    }
    params.delete("page");
    router.push(`/admin/products?${params.toString()}`);
  };

  const handleExport = () => {
    // TODO: Implement CSV export
    console.log("Export products to CSV");
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Recherche */}
          <form onSubmit={handleSearch} className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom ou SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </form>

          {/* Filtre stock faible */}
          <Button
            variant={currentLowStock ? "default" : "outline"}
            onClick={handleLowStockFilter}
            className="flex items-center gap-2"
          >
            <AlertTriangle className="h-4 w-4" />
            Stock faible
          </Button>

          {/* Export */}
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
