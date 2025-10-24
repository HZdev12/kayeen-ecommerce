"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Phone, 
  MapPin, 
  CreditCard, 
  Package,
  Truck,
  Calendar
} from "lucide-react";

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  totalAmount: number;
  subtotal: number;
  discount: number;
  shippingCost: number;
  paymentMethod: string;
  paymentStatus: string;
  notes?: string;
  trackingNumber?: string;
  estimatedDelivery?: Date;
  deliveredAt?: Date;
  createdAt: Date;
  customer: {
    fullName: string;
    phone: string;
    email?: string;
    address: string;
    city: string;
  };
  items: Array<{
    id: string;
    quantity: number;
    price: number;
    product: {
      name: string;
      sku: string;
    };
  }>;
}

interface OrderDetailsProps {
  order: Order;
}

const statusColors = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  SHIPPED: "bg-indigo-100 text-indigo-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

const statusLabels = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  PROCESSING: "En traitement",
  SHIPPED: "Expédiée",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
};

export function OrderDetails({ order }: OrderDetailsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Détails de la commande</span>
          <Badge
            className={`${statusColors[order.status as keyof typeof statusColors]} border-0`}
          >
            {statusLabels[order.status as keyof typeof statusLabels]}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Informations client */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <User className="h-4 w-4" />
            Informations client
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Nom complet</p>
              <p className="font-medium">{order.customer.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Téléphone</p>
              <p className="font-medium flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {order.customer.phone}
              </p>
            </div>
            {order.customer.email && (
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{order.customer.email}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-muted-foreground">Adresse</p>
              <p className="font-medium flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>
                  {order.customer.address}<br />
                  {order.customer.city}
                </span>
              </p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Articles commandés */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Package className="h-4 w-4" />
            Articles commandés
          </h3>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-sm text-muted-foreground">SKU: {item.product.sku}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{item.price} DH</p>
                  <p className="text-sm text-muted-foreground">x{item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Résumé financier */}
        <div>
          <h3 className="font-semibold mb-3">Résumé financier</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sous-total</span>
              <span>{order.subtotal} DH</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Remise</span>
                <span>-{order.discount} DH</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Livraison</span>
              <span>{order.shippingCost === 0 ? "Gratuite" : `${order.shippingCost} DH`}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{order.totalAmount} DH</span>
            </div>
          </div>
        </div>

        {/* Informations de paiement et livraison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Paiement
            </h4>
            <p className="text-sm text-muted-foreground">
              {order.paymentMethod === "CASH_ON_DELIVERY" 
                ? "Paiement à la livraison" 
                : order.paymentMethod
              }
            </p>
            <p className="text-sm">
              Statut: <span className="font-medium">{order.paymentStatus}</span>
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Truck className="h-4 w-4" />
              Livraison
            </h4>
            {order.trackingNumber && (
              <p className="text-sm text-muted-foreground">
                Suivi: <span className="font-medium">{order.trackingNumber}</span>
              </p>
            )}
            {order.estimatedDelivery && (
              <p className="text-sm text-muted-foreground">
                Livraison prévue: {new Date(order.estimatedDelivery).toLocaleDateString("fr-FR")}
              </p>
            )}
            {order.deliveredAt && (
              <p className="text-sm text-green-600">
                Livrée le: {new Date(order.deliveredAt).toLocaleDateString("fr-FR")}
              </p>
            )}
          </div>
        </div>

        {/* Notes */}
        {order.notes && (
          <div>
            <h4 className="font-semibold mb-2">Notes</h4>
            <p className="text-sm bg-muted p-3 rounded-lg">{order.notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
