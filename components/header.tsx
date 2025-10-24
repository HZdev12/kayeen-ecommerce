"use client"

import { Menu, X, Phone, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { LanguageSwitcher } from "./language-switcher"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { t } = useLanguage()

  const scrollToOrder = () => {
    const orderSection = document.getElementById("commander")
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="hidden lg:flex items-center justify-between py-2 border-b border-border/30">
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-3.5 w-3.5 text-accent" />
              <span>{t("guarantee30Days")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-accent" />
              <span>{t("freeShippingMorocco")}</span>
            </div>
          </div>
          <LanguageSwitcher />
        </div>

        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              KAYEEN
            </span>
            <span className="hidden lg:inline-block ltr:ml-3 rtl:mr-3 ltr:pl-3 rtl:pr-3 ltr:border-l rtl:border-r border-border text-xs text-muted-foreground">
              {t("medicalGrade")}
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <a
              href="#produit"
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
            >
              {t("product")}
            </a>
            <a
              href="#avantages"
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
            >
              {t("features")}
            </a>
            <a
              href="#temoignages"
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
            >
              {t("testimonials")}
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <LanguageSwitcher />
            </div>

            <Button
              onClick={scrollToOrder}
              className="hidden md:inline-flex bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-lg shadow-accent/20 transition-all hover:shadow-xl hover:shadow-accent/30"
            >
              {t("buyNow")}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-2">
              <a
                href="#produit"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                {t("product")}
              </a>
              <a
                href="#avantages"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                {t("features")}
              </a>
              <a
                href="#temoignages"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                {t("testimonials")}
              </a>
              <Button
                onClick={scrollToOrder}
                className="w-full mt-2 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              >
                {t("buyNow")}
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
