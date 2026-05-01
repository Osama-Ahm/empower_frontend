import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/landing/HeroSection'
import { DemoAgentSection } from '@/components/landing/DemoAgentSection'
import { FeaturesGrid } from '@/components/landing/FeaturesGrid'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { UseCasesSection } from '@/components/landing/UseCasesSection'
import { PricingSection } from '@/components/landing/PricingSection'
import { TrustBar } from '@/components/landing/TrustBar'
import { TestimonialsSection } from '@/components/landing/TestimonialsSection'
import { SecuritySection } from '@/components/landing/SecuritySection'
import { FinalCTASection } from '@/components/landing/FinalCTASection'
import { RevealObserver } from '@/components/landing/RevealObserver'
import { IntegrationsShowcase } from '@/components/landing/IntegrationsShowcase'
import { FAQSection } from '@/components/landing/FAQSection'

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Navbar />
      <main>
        <HeroSection />
        <IntegrationsShowcase />
        <DemoAgentSection />
        <FeaturesGrid />
        <HowItWorks />
        <PricingSection />
        <UseCasesSection />
        <SecuritySection />
        <TrustBar />
        <TestimonialsSection />
        <FinalCTASection />
        <FAQSection />
      </main>
      <Footer />
    </>
  )
}
