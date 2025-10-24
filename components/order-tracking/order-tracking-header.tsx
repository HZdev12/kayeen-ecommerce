"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Calendar, MapPin } from "lucide-react";

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  totalAmount: number;
  createdAt: Date;
  customer: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
  };
}

interface OrderTrackingHeaderProps {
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

export function OrderTrackingHeader({ order }: OrderTrackingHeaderProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Suivi de commande #{order.orderNumber}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Commande du {new Date(order.createdAt).toLocaleDateString("fr-FR")}
              </div>
              <div className="flex items-center gap-1">
                <Package className="h-4 w-4" />
                {order.totalAmount} DH
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {order.customer.city}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <Badge
              className={`${statusColors[order.status as keyof typeof statusColors]} border-0 text-lg px-4 py-2`}
            >
              {statusLabels[order.status as keyof typeof statusLabels]}
            </Badge>
            <p className="text-sm text-muted-foreground">
              Client: {order.customer.fullName}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
