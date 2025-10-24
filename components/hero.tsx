"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, CheckCircle2, TrendingUp } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function Hero() {
  const { t } = useLanguage()

  const scrollToOrder = () => {
    const orderSection = document.getElementById("commander")
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative pt-20 pb-12 lg:pt-28 lg:pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 ltr:right-0 rtl:left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 ltr:left-0 rtl:right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
                <Shield className="h-4 w-4 text-accent" />
                <span className="text-sm font-semibold text-accent">{t("medicalGrade")}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/30 animate-pulse">
                <TrendingUp className="h-4 w-4 text-destructive" />
                <span className="text-sm font-semibold text-destructive">{t("limitedTimeOffer")}</span>
              </div>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-balance leading-tight">
              {t("heroTitle")}
              <br />
              <span className="text-accent">{t("heroTitleAccent")}</span>
            </h1>

            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl text-pretty">
              {t("heroDescription")}
            </p>

            <div className="flex flex-col gap-3 py-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-foreground font-medium">{t("instantRelief")}</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-foreground font-medium">{t("medicalQualityDesc")}</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-foreground font-medium">{t("freeShippingMorocco")}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={scrollToOrder}
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-base h-16 px-12 shadow-xl shadow-accent/20 font-bold hover:scale-105 transition-all duration-300"
              >
                {t("yesWantRelief")}
                <ArrowRight className="ltr:ml-2 rtl:mr-2 h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-foreground">98%</div>
                <div className="text-sm text-muted-foreground mt-1">{t("satisfaction")}</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-foreground">50K+</div>
                <div className="text-sm text-muted-foreground mt-1">{t("users")}</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-foreground">30j</div>
                <div className="text-sm text-muted-foreground mt-1">{t("moneyBack")}</div>
              </div>
            </div>
          </div>

          {/* Right Content - Product Image */}
          <div className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-secondary/30 to-secondary/5 border border-border shadow-2xl">
              <Image
                src="/images/design-mode/genouille%CC%80re%20.webp"
                alt="Genouillère KAYEEN Pro"
                fill
                className="object-contain p-8 animate-float"
                priority
              />

              {/* Floating Badge */}
              <div className="absolute top-8 ltr:right-8 rtl:left-8 bg-card/95 backdrop-blur-md border border-border rounded-2xl p-5 shadow-xl">
                <Shield className="h-7 w-7 text-accent mb-2" />
                <div className="text-sm font-bold text-foreground">{t("certifiedMedical")}</div>
              </div>
            </div>

            {/* Accent Elements */}
            <div className="absolute -bottom-6 ltr:-left-6 rtl:-right-6 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 ltr:-right-6 rtl:-left-6 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
