"use client"

import { Heart, Shield, Droplets, Zap } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Features() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Heart,
      title: t("compression3D"),
      description: t("compression3DDesc"),
    },
    {
      icon: Droplets,
      title: t("breathable"),
      description: t("breathableDesc"),
    },
    {
      icon: Shield,
      title: t("adjustable"),
      description: t("adjustableDesc"),
    },
    {
      icon: Zap,
      title: t("durable"),
      description: t("durableDesc"),
    },
  ]

  return (
    <section className="py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">{t("featuresTitle")}</h2>
          <p className="text-xl text-muted-foreground leading-relaxed text-pretty">{t("featuresSubtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-card border-2 border-border rounded-2xl p-8 hover:border-accent/50 hover:shadow-2xl transition-all duration-300"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-card-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
