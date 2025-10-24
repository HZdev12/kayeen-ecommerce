"use client"

import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Shield, Truck, CreditCard } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer id="contact" className="bg-gradient-to-b from-primary to-primary/95 text-primary-foreground">
      <div className="border-b border-primary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-sm">{t("guarantee30Days")}</p>
                <p className="text-xs text-primary-foreground/70 mt-1">{t("noQuestions")}</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Truck className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-sm">{t("freeShippingMorocco")}</p>
                <p className="text-xs text-primary-foreground/70 mt-1">24-48h</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-sm">{t("cashOnDelivery")}</p>
                <p className="text-xs text-primary-foreground/70 mt-1">{t("securePaymentDesc")}</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-sm">{t("medicalQuality")}</p>
                <p className="text-xs text-primary-foreground/70 mt-1">{t("certifiedMedical")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-12 gap-12 mb-12">
          {/* Brand - Takes more space */}
          <div className="md:col-span-5">
            <h3 className="text-3xl font-bold mb-4 tracking-tight">KAYEEN</h3>
            <p className="text-primary-foreground/80 leading-relaxed mb-6 max-w-md text-pretty">{t("aboutDesc")}</p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4 text-accent" />
                <span>0695932692</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4 text-accent" />
                <span>contact@kayeen.ma</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 text-accent" />
                <span>{t("freeShippingMorocco")}</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links - Better organized */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold mb-4 text-lg">{t("products")}</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("kneeBraces")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("accessories")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("packs")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("sizeGuide")}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-lg">{t("support")}</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("faq")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("delivery")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("returns")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("contact")}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-lg">{t("legal")}</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("legal")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("privacy")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-accent transition-colors hover:ltr:translate-x-1 hover:rtl:-translate-x-1 inline-block"
                  >
                    {t("terms")}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© 2025 KAYEEN. {t("rights")}</p>
          <p className="text-xs">Made with ❤️ in Morocco</p>
        </div>
      </div>
    </footer>
  )
}
