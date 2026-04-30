import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/landing/HeroSection'
import { DemoAgentSection } from '@/components/landing/DemoAgentSection'
import { FeaturesGrid } from '@/components/landing/FeaturesGrid'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { PricingSection } from '@/components/landing/PricingSection'
import { ROICalculator } from '@/components/landing/ROICalculator'
import { AddOnsStrip } from '@/components/landing/AddOnsStrip'
import { UseCasesSection } from '@/components/landing/UseCasesSection'
import { TestimonialsSection } from '@/components/landing/TestimonialsSection'
import { FinalCTASection } from '@/components/landing/FinalCTASection'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <DemoAgentSection />
        <FeaturesGrid />
        <HowItWorks />
        <PricingSection />
        <ROICalculator />
        <AddOnsStrip />
        <UseCasesSection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  )
}
