"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Package } from "lucide-react";

export function OrderTrackingSearch() {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Recherche par ID de commande
      if (orderId) {
        router.push(`/order/${orderId}`);
        return;
      }

      // Recherche par téléphone (à implémenter côté serveur)
      if (phone) {
        const response = await fetch(`/api/orders/search?phone=${encodeURIComponent(phone)}`);
        const data = await response.json();
        
        if (data.success && data.orders.length > 0) {
          // Rediriger vers la première commande trouvée
          router.push(`/order/${data.orders[0].id}`);
        } else {
          setError("Aucune commande trouvée pour ce numéro de téléphone");
        }
      }
    } catch (error) {
      setError("Erreur lors de la recherche");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="text-center mb-6">
          <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-xl font-semibold mb-2">Suivre votre commande</h2>
          <p className="text-muted-foreground">
            Entrez votre numéro de commande ou votre numéro de téléphone
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="orderId" className="block text-sm font-medium mb-2">
              Numéro de commande
            </label>
            <Input
              id="orderId"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Ex: KY-1234567890-ABC123"
              className="w-full"
            />
          </div>

          <div className="text-center text-sm text-muted-foreground">
            ou
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-2">
              Numéro de téléphone
            </label>
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: 0612345678"
              className="w-full"
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading || (!orderId && !phone)}
            className="w-full"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
                Recherche en cours...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                Rechercher
              </div>
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Besoin d'aide ? Contactez-nous au{" "}
            <a href="tel:+212612345678" className="text-accent hover:underline">
              +212 6XX-XXXXXX
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
