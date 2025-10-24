"use client"

import { useState, useEffect } from "react"
import { Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function CountdownTimer() {
  const { t } = useLanguage()
  const [timeLeft, setTimeLeft] = useState({
    hours: 3,
    minutes: 47,
    seconds: 23,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex items-center justify-center gap-3 bg-destructive/10 border border-destructive/30 rounded-xl px-6 py-4">
      <Clock className="h-5 w-5 text-destructive animate-pulse" />
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-foreground">{t("endsIn")}:</span>
        <div className="flex gap-2">
          <div className="bg-destructive text-destructive-foreground px-3 py-1.5 rounded-lg font-bold text-lg min-w-[3rem] text-center">
            {String(timeLeft.hours).padStart(2, "0")}
          </div>
          <span className="text-lg font-bold text-foreground">:</span>
          <div className="bg-destructive text-destructive-foreground px-3 py-1.5 rounded-lg font-bold text-lg min-w-[3rem] text-center">
            {String(timeLeft.minutes).padStart(2, "0")}
          </div>
          <span className="text-lg font-bold text-foreground">:</span>
          <div className="bg-destructive text-destructive-foreground px-3 py-1.5 rounded-lg font-bold text-lg min-w-[3rem] text-center">
            {String(timeLeft.seconds).padStart(2, "0")}
          </div>
        </div>
      </div>
    </div>
  )
}
