"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Package, Truck, Shield } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function CTA() {
  const { t } = useLanguage()

  const scrollToOrder = () => {
    const orderSection = document.getElementById("commander")
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-secondary text-secondary-foreground p-8 lg:p-16">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-6 text-balance">{t("ctaTitle")}</h2>
            <p className="text-lg lg:text-xl text-secondary-foreground/80 leading-relaxed mb-8">{t("ctaSubtitle")}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                onClick={scrollToOrder}
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-base h-12 px-8"
              >
                {t("orderNowCta")}
                <ArrowRight className="ltr:ml-2 rtl:mr-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base h-12 px-8 border-secondary-foreground/20 hover:bg-secondary-foreground/10 bg-transparent"
              >
                {t("viewSizes")}
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-secondary-foreground/10">
              <div className="flex flex-col items-center gap-2">
                <Package className="h-6 w-6 text-accent" />
                <span className="text-sm font-medium">{t("freeShippingBadge")}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Truck className="h-6 w-6 text-accent" />
                <span className="text-sm font-medium">{t("shipping24h")}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shield className="h-6 w-6 text-accent" />
                <span className="text-sm font-medium">{t("guarantee5Years")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
