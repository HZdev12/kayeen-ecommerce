"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TestAdminPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Test d'authentification Admin</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {session ? (
              <div>
                <h3 className="text-lg font-semibold mb-4">✅ Connecté en tant qu'admin</h3>
                <div className="space-y-2">
                  <p><strong>Nom:</strong> {session.user?.name}</p>
                  <p><strong>Email:</strong> {session.user?.email}</p>
                  <p><strong>Rôle:</strong> {session.user?.role}</p>
                </div>
                <div className="flex gap-4 mt-6">
                  <Button onClick={() => signOut()}>
                    Se déconnecter
                  </Button>
                  <Button asChild>
                    <a href="/admin">Accéder au dashboard</a>
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-semibold mb-4">❌ Non connecté</h3>
                <p className="text-muted-foreground mb-4">
                  Vous devez vous connecter pour accéder au dashboard admin.
                </p>
                <Button onClick={() => signIn()}>
                  Se connecter
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
