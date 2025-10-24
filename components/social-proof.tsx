"use client"

import { useLanguage } from "@/lib/language-context"
import { Eye, ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react"

export function SocialProof() {
  const { t, language } = useLanguage()
  const [viewers, setViewers] = useState(47)
  const [recentSales, setRecentSales] = useState(23)

  useEffect(() => {
    const viewerInterval = setInterval(() => {
      setViewers((prev) => Math.max(35, Math.min(65, prev + Math.floor(Math.random() * 7) - 3)))
    }, 5000)

    const salesInterval = setInterval(() => {
      setRecentSales((prev) => Math.max(15, Math.min(35, prev + Math.floor(Math.random() * 5) - 2)))
    }, 8000)

    return () => {
      clearInterval(viewerInterval)
      clearInterval(salesInterval)
    }
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-40 space-y-3 max-w-xs hidden md:block">
      {/* Live viewers */}
      <div className="bg-card border border-border rounded-lg px-4 py-3 shadow-xl backdrop-blur-sm animate-slide-in-left">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <Eye className="h-5 w-5 text-accent" />
          </div>
          <div>
            <div className="text-sm font-bold text-foreground">
              {viewers} {t("peopleViewing")}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>{language === "fr" ? "En direct" : "مباشر"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent sales */}
      <div className="bg-card border border-border rounded-lg px-4 py-3 shadow-xl backdrop-blur-sm animate-slide-in-left animation-delay-200">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <ShoppingCart className="h-5 w-5 text-accent" />
          </div>
          <div>
            <div className="text-sm font-bold text-foreground">{t("recentPurchases")}</div>
            <div className="text-xs text-muted-foreground">
              {recentSales} {t("soldLast24h")}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
