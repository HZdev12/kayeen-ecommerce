"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  CheckCircle, 
  Package, 
  Truck, 
  AlertCircle,
  Save
} from "lucide-react";

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  trackingNumber?: string;
  estimatedDelivery?: Date;
  deliveredAt?: Date;
}

interface OrderStatusUpdateProps {
  order: Order;
}

const statusOptions = [
  { value: "PENDING", label: "En attente", icon: Clock, color: "bg-yellow-100 text-yellow-800" },
  { value: "CONFIRMED", label: "Confirmée", icon: CheckCircle, color: "bg-blue-100 text-blue-800" },
  { value: "PROCESSING", label: "En traitement", icon: Package, color: "bg-purple-100 text-purple-800" },
  { value: "SHIPPED", label: "Expédiée", icon: Truck, color: "bg-indigo-100 text-indigo-800" },
  { value: "DELIVERED", label: "Livrée", icon: CheckCircle, color: "bg-green-100 text-green-800" },
  { value: "CANCELLED", label: "Annulée", icon: AlertCircle, color: "bg-red-100 text-red-800" },
];

export function OrderStatusUpdate({ order }: OrderStatusUpdateProps) {
  const [status, setStatus] = useState(order.status);
  const [trackingNumber, setTrackingNumber] = useState(order.trackingNumber || "");
  const [estimatedDelivery, setEstimatedDelivery] = useState(
    order.estimatedDelivery ? new Date(order.estimatedDelivery).toISOString().split('T')[0] : ""
  );
  const [notes, setNotes] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdateStatus = async () => {
    setIsUpdating(true);
    
    try {
      const response = await fetch(`/api/orders/${order.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
          trackingNumber: trackingNumber || undefined,
          estimatedDelivery: estimatedDelivery || undefined,
          notes: notes || undefined,
        }),
      });

      if (response.ok) {
        // Success - reload page or show success message
        window.location.reload();
      } else {
        console.error("Failed to update order status");
      }
    } catch (error) {
      console.error("Error updating order status:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const currentStatusOption = statusOptions.find(opt => opt.value === order.status);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mise à jour du statut</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Statut actuel */}
        <div>
          <Label className="text-sm font-medium">Statut actuel</Label>
          <div className="mt-2">
            {currentStatusOption && (
              <Badge className={`${currentStatusOption.color} border-0`}>
                <currentStatusOption.icon className="h-3 w-3 mr-1" />
                {currentStatusOption.label}
              </Badge>
            )}
          </div>
        </div>

        {/* Nouveau statut */}
        <div>
          <Label htmlFor="status" className="text-sm font-medium">
            Nouveau statut
          </Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Sélectionner un statut" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center gap-2">
                    <option.icon className="h-4 w-4" />
                    {option.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Numéro de suivi */}
        {(status === "SHIPPED" || status === "DELIVERED") && (
          <div>
            <Label htmlFor="tracking" className="text-sm font-medium">
              Numéro de suivi
            </Label>
            <Input
              id="tracking"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              placeholder="Ex: 1Z999AA1234567890"
              className="mt-2"
            />
          </div>
        )}

        {/* Date de livraison estimée */}
        {status === "SHIPPED" && (
          <div>
            <Label htmlFor="delivery" className="text-sm font-medium">
              Date de livraison estimée
            </Label>
            <Input
              id="delivery"
              type="date"
              value={estimatedDelivery}
              onChange={(e) => setEstimatedDelivery(e.target.value)}
              className="mt-2"
            />
          </div>
        )}

        {/* Notes */}
        <div>
          <Label htmlFor="notes" className="text-sm font-medium">
            Notes (optionnel)
          </Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ajouter des notes pour cette mise à jour..."
            className="mt-2"
            rows={3}
          />
        </div>

        {/* Bouton de mise à jour */}
        <Button
          onClick={handleUpdateStatus}
          disabled={isUpdating || status === order.status}
          className="w-full"
        >
          {isUpdating ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
              Mise à jour...
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Save className="h-4 w-4" />
              Mettre à jour le statut
            </div>
          )}
        </Button>

        {/* Actions rapides */}
        <div className="pt-4 border-t">
          <h4 className="text-sm font-medium mb-3">Actions rapides</h4>
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                setStatus("CONFIRMED");
                setNotes("Commande confirmée par l'administrateur");
              }}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Confirmer la commande
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                setStatus("SHIPPED");
                setNotes("Commande expédiée");
              }}
            >
              <Truck className="h-4 w-4 mr-2" />
              Marquer comme expédiée
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
