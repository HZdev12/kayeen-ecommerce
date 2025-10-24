"use client"

import { Star } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function Testimonials() {
  const { t } = useLanguage()

  const testimonials = [
    {
      name: t("testimonial1Name"),
      role: t("testimonial1Role"),
      content: t("testimonial1Content"),
      rating: 5,
      image: "/elderly-woman-smiling.jpg",
    },
    {
      name: t("testimonial2Name"),
      role: t("testimonial2Role"),
      content: t("testimonial2Content"),
      rating: 5,
      image: "/middle-aged-man-professional.jpg",
    },
    {
      name: t("testimonial3Name"),
      role: t("testimonial3Role"),
      content: t("testimonial3Content"),
      rating: 5,
      image: "/female-doctor-professional.jpg",
    },
  ]

  return (
    <section id="temoignages" className="py-16 lg:py-20 bg-secondary/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">{t("testimonialsTitle")}</h2>
          <p className="text-xl text-muted-foreground leading-relaxed text-pretty">{t("testimonialsSubtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border-2 border-border rounded-2xl p-8 hover:shadow-2xl hover:border-accent/30 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-card-foreground leading-relaxed mb-8 text-lg">"{testimonial.content}"</p>

              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden bg-muted border-2 border-accent/20">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-card-foreground text-lg">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
