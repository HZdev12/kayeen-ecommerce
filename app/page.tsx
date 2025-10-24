"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { ProductShowcase } from "@/components/product-showcase"
import { WhoIsItFor } from "@/components/who-is-it-for"
import { Benefits } from "@/components/benefits"
import { Testimonials } from "@/components/testimonials"
import { OrderForm } from "@/components/order-form"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { UrgencyBanner } from "@/components/urgency-banner"
import { SocialProof } from "@/components/social-proof"
import { StickyCTA } from "@/components/sticky-cta"
import { ProductStructuredData, StructuredData } from "@/components/structured-data"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ProductStructuredData />
      <StructuredData 
        type="organization" 
        data={null} 
      />
      <UrgencyBanner />
      <Header />
      <Hero />
      <Features />
      <ProductShowcase />
      <WhoIsItFor />
      <Benefits />
      <Testimonials />
      <OrderForm />
      <CTA />
      <Footer />
      <SocialProof />
      <StickyCTA />
    </main>
  )
}
