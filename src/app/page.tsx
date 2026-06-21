import Hero from '@/sections/Hero'
import AboutPreview from '@/sections/AboutPreview'
import ProductCategories from '@/sections/ProductCategories'
import WhyChooseUs from '@/sections/WhyChooseUs'
import QualityAssurance from '@/sections/QualityAssurance'
import VisionMission from '@/sections/VisionMission'
import CallToAction from '@/sections/CTA'
import FaqSection from '@/sections/FaqSection'
import ContactPreview from '@/sections/ContactPreview'


export default function HomePage() {
  return (
    <>  
      <main>
        <Hero />
        <AboutPreview />
        <ProductCategories />
        <WhyChooseUs />
        <QualityAssurance />
        <VisionMission/>
        <CallToAction/>
        <FaqSection/>
        <ContactPreview/>
      </main>
    </>
  )
}