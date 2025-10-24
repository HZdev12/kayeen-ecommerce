"use client"

import { useLanguage } from "@/lib/language-context"
import { Clock, Flame, TrendingUp } from "lucide-react"
import { useEffect, useState } from "react"

export function UrgencyBanner() {
  const { t } = useLanguage()
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 45, seconds: 30 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-gradient-to-r from-accent/90 to-accent text-accent-foreground py-3 px-4 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-medium">
        <div className="flex items-center gap-2">
          <Flame className="h-4 w-4 animate-pulse" />
          <span className="font-bold">{t("limitedOffer")}</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4" />
          <span>
            {String(timeLeft.hours).padStart(2, "0")}:{String(timeLeft.minutes).padStart(2, "0")}:
            {String(timeLeft.seconds).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4" />
          <span>{t("stockAlert")}</span>
        </div>
      </div>
    </div>
  )
}
