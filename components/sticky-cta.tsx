"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, TrendingUp } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function StickyCTA() {
  const { t } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling 500px
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToOrder = () => {
    const orderSection = document.getElementById("commander")
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-background/95 backdrop-blur-lg border-t-2 border-accent/30 shadow-2xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/10 border border-destructive/30 text-destructive text-sm font-semibold animate-pulse">
                <TrendingUp className="h-4 w-4" />
                <span>{t("limitedStock")}</span>
              </div>
              <div className="text-sm sm:text-base">
                <span className="text-muted-foreground ltr:mr-2 rtl:ml-2">{t("piece2")}:</span>
                <span className="text-2xl font-bold text-accent">129 {t("dh")}</span>
              </div>
            </div>
            <Button
              onClick={scrollToOrder}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold shadow-xl shadow-accent/20 hover:scale-105 transition-all duration-300 h-12 px-6 sm:px-8"
            >
              <ShoppingCart className="ltr:mr-2 rtl:ml-2 h-5 w-5" />
              {t("orderNowSticky")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
