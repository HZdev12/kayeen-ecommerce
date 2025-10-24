"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  CheckCircle, 
  Package, 
  Truck, 
  AlertCircle,
  XCircle
} from "lucide-react";

interface StatusHistory {
  id: string;
  status: string;
  notes?: string;
  createdAt: Date;
}

interface OrderTrackingTimelineProps {
  statusHistory: StatusHistory[];
}

const statusConfig = {
  PENDING: {
    icon: Clock,
    label: "En attente",
    color: "bg-yellow-100 text-yellow-800",
    description: "Commande reçue et en attente de traitement"
  },
  CONFIRMED: {
    icon: CheckCircle,
    label: "Confirmée",
    color: "bg-blue-100 text-blue-800",
    description: "Commande confirmée par l'équipe"
  },
  PROCESSING: {
    icon: Package,
    label: "En traitement",
    color: "bg-purple-100 text-purple-800",
    description: "Commande en cours de préparation"
  },
  SHIPPED: {
    icon: Truck,
    label: "Expédiée",
    color: "bg-indigo-100 text-indigo-800",
    description: "Commande expédiée et en cours de livraison"
  },
  DELIVERED: {
    icon: CheckCircle,
    label: "Livrée",
    color: "bg-green-100 text-green-800",
    description: "Commande livrée avec succès"
  },
  CANCELLED: {
    icon: XCircle,
    label: "Annulée",
    color: "bg-red-100 text-red-800",
    description: "Commande annulée"
  },
};

export function OrderTrackingTimeline({ statusHistory }: OrderTrackingTimelineProps) {
  if (statusHistory.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Historique du statut</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">
            Aucun historique disponible
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historique du statut</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {statusHistory.map((entry, index) => {
            const config = statusConfig[entry.status as keyof typeof statusConfig];
            const isLatest = index === 0;
            
            return (
              <div key={entry.id} className="flex gap-4">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isLatest ? config.color : "bg-muted"
                  }`}>
                    <config.icon className="h-4 w-4" />
                  </div>
                  {index < statusHistory.length - 1 && (
                    <div className="w-px h-8 bg-border mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge
                      className={`${config.color} border-0`}
                    >
                      {config.label}
                    </Badge>
                    {isLatest && (
                      <Badge variant="outline" className="text-xs">
                        Actuel
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {config.description}
                  </p>
                  {entry.notes && (
                    <p className="text-sm bg-muted p-2 rounded">
                      {entry.notes}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(entry.createdAt).toLocaleString("fr-FR")}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
