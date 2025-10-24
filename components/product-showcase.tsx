"use client"

import { Button } from "@/components/ui/button"
import { Check, Star, Package, Shield, AlertCircle } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { CountdownTimer } from "./countdown-timer"

export function ProductShowcase() {
  const { t } = useLanguage()

  const benefits = [
    t("instantRelief"),
    t("reinforcedStability"),
    t("reducesInflammation"),
    t("improvesCirculation"),
    t("allDayComfort"),
    t("customAdjustment"),
    t("fasterRecovery"),
    t("injuryPrevention"),
  ]

  const scrollToOrder = () => {
    const orderSection = document.getElementById("commander")
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="produit" className="py-16 lg:py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto mb-12">
          <CountdownTimer />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Product Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-secondary/30 to-secondary/5 border-2 border-border shadow-2xl">
              <Image
                src="/images/design-mode/genouille%CC%80re%20.webp"
                alt="Genouillère KAYEEN - Vue détaillée"
                fill
                className="object-contain p-8"
              />
            </div>

            {/* Rating Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-card border-2 border-accent/30 rounded-2xl px-8 py-4 shadow-2xl backdrop-blur-md flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <span className="text-base font-bold text-foreground">4.9/5</span>
              <span className="text-sm text-muted-foreground">(2,847 avis)</span>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-semibold">
                  <Shield className="h-4 w-4" />
                  {t("bestSeller")}
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/30 text-destructive text-sm font-semibold animate-pulse">
                  <AlertCircle className="h-4 w-4" />
                  <span>
                    {t("onlyLeft")} 12 {t("inStock")}
                  </span>
                </div>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-balance">{t("productTitle")}</h2>
              <p className="text-xl text-muted-foreground leading-relaxed text-pretty">{t("productDescription")}</p>
            </div>

            {/* Benefits List */}
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-accent font-bold" />
                  </div>
                  <span className="text-base text-foreground leading-relaxed">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-8 border-t-2 border-border">
              {/* 1 Piece */}
              <div className="flex items-center justify-between p-6 rounded-2xl border-2 border-border bg-card hover:border-accent/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <Package className="h-6 w-6 text-muted-foreground" />
                  <div>
                    <div className="font-bold text-lg text-foreground">{t("piece1")}</div>
                    <div className="text-sm text-muted-foreground">{t("freeDelivery")}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-foreground">69 {t("dh")}</div>
                </div>
              </div>

              {/* 2 Pieces - Popular with enhanced urgency */}
              <div className="relative flex items-center justify-between p-6 rounded-2xl border-2 border-accent bg-accent/5 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="absolute -top-3 ltr:left-6 rtl:right-6 px-4 py-1.5 bg-accent text-accent-foreground text-xs font-bold rounded-full shadow-md">
                  {t("mostPopular")} - {t("saveNow")}!
                </div>
                <div className="flex items-center gap-4">
                  <Package className="h-6 w-6 text-accent" />
                  <div>
                    <div className="font-bold text-lg text-foreground">{t("piece2")}</div>
                    <div className="text-sm text-accent font-semibold">
                      {t("save")} 9 {t("dh")} + {t("freeDelivery")}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base text-muted-foreground line-through">138 {t("dh")}</div>
                  <div className="text-3xl font-bold text-accent">129 {t("dh")}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Button
                onClick={scrollToOrder}
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-16 font-bold shadow-xl shadow-accent/20 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
              >
                {t("yesWantRelief")}
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  <span className="font-bold text-accent">247</span> {t("claimedOffer")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center p-4 rounded-xl bg-muted/50 border border-border">
                <div className="text-sm font-bold text-foreground">{t("guarantee30Days")}</div>
                <div className="text-xs text-muted-foreground mt-1">{t("riskFree")}</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted/50 border border-border">
                <div className="text-sm font-bold text-foreground">{t("freeShippingMorocco")}</div>
                <div className="text-xs text-muted-foreground mt-1">24-48h</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
