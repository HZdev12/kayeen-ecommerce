"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  User, 
  MapPin, 
  Phone, 
  CreditCard,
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
  trackingNumber?: string;
  estimatedDelivery?: Date;
  deliveredAt?: Date;
  createdAt: Date;
  customer: {
    fullName: string;
    phone: string;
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

interface OrderTrackingDetailsProps {
  order: Order;
}

export function OrderTrackingDetails({ order }: OrderTrackingDetailsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Détails de la commande
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Articles commandés */}
        <div>
          <h3 className="font-semibold mb-3">Articles commandés</h3>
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
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{order.totalAmount} DH</span>
            </div>
          </div>
        </div>

        {/* Informations client */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <User className="h-4 w-4" />
            Informations client
          </h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>{order.customer.fullName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{order.customer.phone}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div>
                <p>{order.customer.address}</p>
                <p>{order.customer.city}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Informations de paiement et livraison */}
        <div className="grid grid-cols-1 gap-4">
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
      </CardContent>
    </Card>
  );
}
