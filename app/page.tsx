import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { LogoStrip } from "@/components/logo-strip"
import { DashboardFeatures } from "@/components/dashboard-features"
import { Analytics } from "@/components/analytics"
import { RiskManagement } from "@/components/risk-management"
import { Pricing } from "@/components/pricing"
import { Testimonials } from "@/components/testimonials"
import { Faq } from "@/components/faq"
import { ContactForm } from "@/components/contact-form"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <Hero />
      <LogoStrip />
      <DashboardFeatures />
      <Analytics />
      <RiskManagement />
      <Pricing />
      <Testimonials />
      <Faq />
      <ContactForm />
      <SiteFooter />
    </main>
  )
}
