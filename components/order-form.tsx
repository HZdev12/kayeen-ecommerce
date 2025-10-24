"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/lib/language-context"
import { Package, Truck, CheckCircle2, MapPin, Phone, User, CreditCard, Shield, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function OrderForm() {
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    quantity: "2",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const moroccanCities = [
    "casablanca",
    "rabat",
    "marrakech",
    "fes",
    "tangier",
    "agadir",
    "meknes",
    "oujda",
    "kenitra",
    "tetouan",
    "safi",
    "mohammedia",
    "khouribga",
    "beni",
    "elJadida",
    "nador",
  ]

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = t("requiredField")
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t("requiredField")
    } else if (!/^0[5-7][0-9]{8}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = t("invalidPhone")
    }

    if (!formData.address.trim()) {
      newErrors.address = t("requiredField")
    }

    if (!formData.city) {
      newErrors.city = t("requiredField")
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      try {
        setIsSubmitted(true)
        
        // Prepare order data
        const orderData = {
          customer: {
            fullName: formData.fullName,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
          },
          items: [
            {
              productId: "kayeen-pro-knee-brace", // Default product ID
              quantity: parseInt(formData.quantity),
              price: formData.quantity === "1" ? 69 : 64.5, // Price per unit
            }
          ],
          paymentMethod: "CASH_ON_DELIVERY",
        }

        // Submit to API
        const response = await fetch("/api/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData),
        })

        const result = await response.json()

        if (result.success) {
          // Success - show success message
          console.log("Order created successfully:", result.order)
        } else {
          // Error - show error message
          console.error("Order creation failed:", result.error)
          setIsSubmitted(false)
          // You could add a toast notification here
        }
      } catch (error) {
        console.error("Order submission error:", error)
        setIsSubmitted(false)
        // You could add a toast notification here
      }

      // Reset form after delay
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          fullName: "",
          phone: "",
          address: "",
          city: "",
          quantity: "2",
        })
      }, 3000)
    }
  }

  const getPrice = () => {
    return formData.quantity === "1" ? 69 : 129
  }

  const getSavings = () => {
    return formData.quantity === "2" ? 9 : 0
  }

  if (isSubmitted) {
    return (
      <section id="commander" className="py-16 lg:py-24 bg-gradient-to-b from-background to-accent/5">
        <div className="container mx-auto px-4 lg:px-8">
          <Card className="max-w-2xl mx-auto border-2 border-accent/30 shadow-2xl">
            <CardContent className="pt-12 pb-12 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                  <CheckCircle2 className="h-12 w-12 text-accent" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">{t("orderSuccess")}</h3>
              <p className="text-lg text-muted-foreground">{t("orderSuccessMessage")}</p>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="commander" className="py-16 lg:py-24 bg-gradient-to-b from-background to-accent/5">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/30 text-destructive text-sm font-semibold mb-4 animate-pulse">
              <AlertCircle className="h-4 w-4" />
              {t("lastChance")} - {t("onlyLeft")} 12 {t("inStock")}
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">{t("orderFormTitle")}</h2>
            <p className="text-xl text-muted-foreground text-pretty">{t("joinThousands")}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Order Form */}
            <div className="lg:col-span-2">
              <Card className="border-2 border-border shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">{t("orderFormTitle")}</CardTitle>
                  <CardDescription>{t("orderFormSubtitle")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-base font-semibold flex items-center gap-2">
                        <User className="h-4 w-4 text-accent" />
                        {t("fullName")}
                      </Label>
                      <Input
                        id="fullName"
                        type="text"
                        placeholder={t("fullNamePlaceholder")}
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`h-12 text-base ${errors.fullName ? "border-destructive" : ""}`}
                      />
                      {errors.fullName && <p className="text-sm text-destructive">{errors.fullName}</p>}
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-base font-semibold flex items-center gap-2">
                        <Phone className="h-4 w-4 text-accent" />
                        {t("phone")}
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder={t("phonePlaceholder")}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`h-12 text-base ${errors.phone ? "border-destructive" : ""}`}
                      />
                      {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                    </div>

                    {/* City */}
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-base font-semibold flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-accent" />
                        {t("city")}
                      </Label>
                      <Select
                        value={formData.city}
                        onValueChange={(value) => setFormData({ ...formData, city: value })}
                      >
                        <SelectTrigger className={`h-12 text-base ${errors.city ? "border-destructive" : ""}`}>
                          <SelectValue placeholder={t("cityPlaceholder")} />
                        </SelectTrigger>
                        <SelectContent>
                          {moroccanCities.map((city) => (
                            <SelectItem key={city} value={city}>
                              {t(city as any)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.city && <p className="text-sm text-destructive">{errors.city}</p>}
                    </div>

                    {/* Address */}
                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-base font-semibold flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-accent" />
                        {t("address")}
                      </Label>
                      <Input
                        id="address"
                        type="text"
                        placeholder={t("addressPlaceholder")}
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className={`h-12 text-base ${errors.address ? "border-destructive" : ""}`}
                      />
                      {errors.address && <p className="text-sm text-destructive">{errors.address}</p>}
                    </div>

                    {/* Quantity Selection */}
                    <div className="space-y-3">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <Package className="h-4 w-4 text-accent" />
                        {t("selectQuantity")}
                      </Label>
                      <RadioGroup
                        value={formData.quantity}
                        onValueChange={(value) => setFormData({ ...formData, quantity: value })}
                      >
                        <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-accent/30 transition-all cursor-pointer">
                          <RadioGroupItem value="1" id="pack1" />
                          <Label htmlFor="pack1" className="flex-1 cursor-pointer">
                            <div className="flex items-center justify-between">
                              <span className="text-base font-medium">{t("pack1")}</span>
                              <span className="text-lg font-bold">69 {t("dh")}</span>
                            </div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-accent bg-accent/5 hover:border-accent transition-all cursor-pointer relative">
                          <div className="absolute -top-2 ltr:left-4 rtl:right-4 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full">
                            {t("saveNow")} 9 {t("dh")}
                          </div>
                          <RadioGroupItem value="2" id="pack2" />
                          <Label htmlFor="pack2" className="flex-1 cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-base font-semibold">{t("pack2")}</div>
                                <div className="text-sm text-muted-foreground line-through">138 {t("dh")}</div>
                              </div>
                              <span className="text-lg font-bold text-accent">129 {t("dh")}</span>
                            </div>
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Payment Method */}
                    <div className="space-y-3">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-accent" />
                        {t("paymentMethod")}
                      </Label>
                      <div className="p-4 rounded-xl border-2 border-accent bg-accent/5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                            <Truck className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <div className="font-bold text-foreground">{t("cashOnDelivery")}</div>
                            <div className="text-sm text-muted-foreground">{t("cashOnDeliveryDesc")}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-16 font-bold shadow-xl shadow-accent/20 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                    >
                      {t("yesWantRelief")}
                    </Button>

                    {/* Trust Indicators */}
                    <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground pt-2">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-accent" />
                        <span>{t("securePaymentDesc")}</span>
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="border-2 border-border shadow-xl sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl">{t("orderSummary")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {getSavings() > 0 && (
                    <div className="bg-accent/10 border border-accent/30 rounded-lg p-3 mb-4">
                      <div className="flex items-center gap-2 text-accent font-bold text-sm">
                        <CheckCircle2 className="h-4 w-4" />
                        {t("save")} {getSavings()} {t("dh")} {t("todayOnly")}!
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">{t("subtotal")}</span>
                    <span className="font-semibold">
                      {getPrice()} {t("dh")}
                    </span>
                  </div>
                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">{t("delivery")}</span>
                    <span className="font-semibold text-accent">{t("free")}</span>
                  </div>
                  <div className="border-t-2 border-border pt-4">
                    <div className="flex justify-between text-xl font-bold">
                      <span>{t("total")}</span>
                      <span className="text-accent">
                        {getPrice()} {t("dh")}
                      </span>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-muted-foreground">{t("freeDelivery")}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-muted-foreground">{t("cashOnDelivery")}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-muted-foreground">{t("moneyBack")}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
