"use client"

import { Heart, Activity, Stethoscope, Briefcase, Users, Trophy } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function WhoIsItFor() {
  const { t } = useLanguage()

  const audiences = [
    {
      icon: Heart,
      title: t("arthritis"),
      description: t("arthritisDesc"),
    },
    {
      icon: Activity,
      title: t("injury"),
      description: t("injuryDesc"),
    },
    {
      icon: Stethoscope,
      title: t("postSurgery"),
      description: t("postSurgeryDesc"),
    },
    {
      icon: Briefcase,
      title: t("daily"),
      description: t("dailyDesc"),
    },
    {
      icon: Users,
      title: t("elderly"),
      description: t("elderlyDesc"),
    },
    {
      icon: Trophy,
      title: t("sports"),
      description: t("sportsDesc"),
    },
  ]

  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">{t("whoTitle")}</h2>
          <p className="text-xl text-muted-foreground leading-relaxed text-pretty">{t("whoSubtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="group bg-card border-2 border-border rounded-2xl p-8 hover:border-accent/50 hover:shadow-2xl transition-all duration-300"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-110 transition-all duration-300">
                <audience.icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-card-foreground">{audience.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{audience.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
