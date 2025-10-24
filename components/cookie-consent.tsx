"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  Cookie, 
  Settings, 
  Check, 
  X,
  Shield,
  BarChart3,
  Target
} from "lucide-react";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true, // Always true
    analytics: false,
    marketing: false,
    functional: false,
  });

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    const allPreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    };
    
    localStorage.setItem("cookie-consent", JSON.stringify(allPreferences));
    localStorage.setItem("cookie-consent-date", new Date().toISOString());
    setIsVisible(false);
    
    // Initialize analytics with consent
    if (typeof window !== "undefined") {
      // Enable Google Analytics
      if (window.gtag) {
        window.gtag("consent", "update", {
          analytics_storage: "granted",
          ad_storage: "granted",
        });
      }
      
      // Enable Facebook Pixel
      if (window.fbq) {
        window.fbq("consent", "grant");
      }
    }
  };

  const handleRejectAll = () => {
    const minimalPreferences = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    };
    
    localStorage.setItem("cookie-consent", JSON.stringify(minimalPreferences));
    localStorage.setItem("cookie-consent-date", new Date().toISOString());
    setIsVisible(false);
    
    // Disable analytics
    if (typeof window !== "undefined") {
      if (window.gtag) {
        window.gtag("consent", "update", {
          analytics_storage: "denied",
          ad_storage: "denied",
        });
      }
      
      if (window.fbq) {
        window.fbq("consent", "revoke");
      }
    }
  };

  const handleSavePreferences = () => {
    localStorage.setItem("cookie-consent", JSON.stringify(preferences));
    localStorage.setItem("cookie-consent-date", new Date().toISOString());
    setIsVisible(false);
    
    // Update analytics based on preferences
    if (typeof window !== "undefined") {
      if (window.gtag) {
        window.gtag("consent", "update", {
          analytics_storage: preferences.analytics ? "granted" : "denied",
          ad_storage: preferences.marketing ? "granted" : "denied",
        });
      }
      
      if (window.fbq) {
        if (preferences.marketing) {
          window.fbq("consent", "grant");
        } else {
          window.fbq("consent", "revoke");
        }
      }
    }
  };

  const updatePreference = (key: keyof CookiePreferences, value: boolean) => {
    if (key === "necessary") return; // Can't change necessary cookies
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Cookie Banner */}
      <Card className="relative w-full max-w-2xl bg-background border-2 shadow-xl">
        <CardContent className="p-6">
          {!showSettings ? (
            // Main consent view
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <Cookie className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Gestion des cookies</h3>
                  <p className="text-sm text-muted-foreground">
                    Nous utilisons des cookies pour améliorer votre expérience
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Ce site utilise des cookies pour analyser le trafic, personnaliser le contenu 
                  et améliorer votre expérience. Vous pouvez choisir quels cookies accepter.
                </p>
                
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-green-500" />
                  <span>Vos données sont protégées et conformes au RGPD</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handleAcceptAll}
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Accepter tout
                </Button>
                <Button
                  onClick={handleRejectAll}
                  variant="outline"
                  className="flex-1"
                >
                  <X className="h-4 w-4 mr-2" />
                  Refuser tout
                </Button>
                <Button
                  onClick={() => setShowSettings(true)}
                  variant="outline"
                  className="flex-1"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Personnaliser
                </Button>
              </div>
            </div>
          ) : (
            // Settings view
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Préférences des cookies</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSettings(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-4">
                {/* Necessary cookies */}
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-green-500" />
                    <div>
                      <Label className="font-medium">Cookies nécessaires</Label>
                      <p className="text-sm text-muted-foreground">
                        Essentiels au fonctionnement du site
                      </p>
                    </div>
                  </div>
                  <Switch checked={true} disabled />
                </div>

                {/* Analytics cookies */}
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="h-5 w-5 text-blue-500" />
                    <div>
                      <Label className="font-medium">Cookies d'analyse</Label>
                      <p className="text-sm text-muted-foreground">
                        Google Analytics, statistiques d'usage
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={preferences.analytics}
                    onCheckedChange={(checked) => updatePreference("analytics", checked)}
                  />
                </div>

                {/* Marketing cookies */}
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-purple-500" />
                    <div>
                      <Label className="font-medium">Cookies marketing</Label>
                      <p className="text-sm text-muted-foreground">
                        Facebook Pixel, publicité personnalisée
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={preferences.marketing}
                    onCheckedChange={(checked) => updatePreference("marketing", checked)}
                  />
                </div>

                {/* Functional cookies */}
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Settings className="h-5 w-5 text-orange-500" />
                    <div>
                      <Label className="font-medium">Cookies fonctionnels</Label>
                      <p className="text-sm text-muted-foreground">
                        Préférences utilisateur, langue
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={preferences.functional}
                    onCheckedChange={(checked) => updatePreference("functional", checked)}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleSavePreferences}
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Sauvegarder
                </Button>
                <Button
                  onClick={() => setShowSettings(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Annuler
                </Button>
              </div>
            </div>
          )}

          <div className="mt-4 pt-4 border-t">
            <p className="text-xs text-muted-foreground text-center">
              En continuant, vous acceptez notre{" "}
              <a href="/legal/politique-confidentialite" className="text-accent hover:underline">
                politique de confidentialité
              </a>
              {" "}et nos{" "}
              <a href="/legal/mentions-legales" className="text-accent hover:underline">
                mentions légales
              </a>
              .
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
