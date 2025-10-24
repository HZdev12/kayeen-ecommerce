"use client"

import { Heart, Shield, TrendingUp, Activity, Users, Zap } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Benefits() {
  const { t } = useLanguage()

  const benefits = [
    {
      icon: Heart,
      title: t("painRelief"),
      description: t("painReliefDesc"),
    },
    {
      icon: Shield,
      title: t("stability"),
      description: t("stabilityDesc"),
    },
    {
      icon: TrendingUp,
      title: t("recovery"),
      description: t("recoveryDesc"),
    },
    {
      icon: Activity,
      title: t("circulation"),
      description: t("circulationDesc"),
    },
    {
      icon: Users,
      title: t("mobility"),
      description: t("mobilityDesc"),
    },
    {
      icon: Zap,
      title: t("prevention"),
      description: t("preventionDesc"),
    },
  ]

  return (
    <section id="avantages" className="py-16 lg:py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            {t("keyBenefits")}
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">{t("whyChooseKayeen")}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{t("completeSolution")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-2xl p-6 lg:p-8 hover:shadow-xl hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>

              <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                <benefit.icon className="h-7 w-7" />
              </div>

              <h3 className="text-xl lg:text-2xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4 text-accent" />
            <span>{t("certifiedMedicalProduct")}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
