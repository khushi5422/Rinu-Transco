import Hero from '@/sections/home/Hero'
import AboutPreview from '@/sections/home/AboutPreview'
import ProductCategories from '@/sections/home/ProductCategories'
import WhyChooseUs from '@/sections/home/WhyChooseUs'
import QualityAssurance from '@/sections/home/QualityAssurance'
import VisionMission from '@/sections/home/VisionMission'
import CallToAction from '@/sections/home/CTA'
import FaqSection from '@/sections/home/FaqSection'
import ContactPreview from '@/sections/home/ContactPreview'
import FeaturedProducts from '@/sections/home/FeaturedProducts'
import Industries from '@/sections/home/Industries'


export default function HomePage() {
  return (
    <>  
      <main>
        <Hero />
       <FeaturedProducts/>
        <AboutPreview />
        <Industries/>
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