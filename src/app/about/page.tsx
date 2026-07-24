import AboutHero from '@/sections/about/AboutHero'

// import CompanyOverview from '@/sections/about/CompanyOverview'

import AboutVisionMission from '@/sections/about/AboutVisionMission'

import WhyChooseUs from '@/sections/home/WhyChooseUs'

import QualityAssurance from '@/sections/home/QualityAssurance'
import CompanyOverview from '@/sections/about/CompanyOverview'
import IndustrialStats from '@/sections/about/IndustrialStats'
import CallToAction from '@/sections/home/CTA'

export default function AboutPage() {

    return (

        <main>

            <AboutHero />

            <CompanyOverview />

            <AboutVisionMission />

            <WhyChooseUs />

            <QualityAssurance />

            <IndustrialStats />

            <CallToAction />

        </main>

    )
}