import ContactInfo from "@/sections/contact/ContactInfo";
import ContactFormSection from "@/sections/contact/ContactFormSection";
import MapSection from "@/sections/contact/MapSection";
import ContactHero from "@/sections/contact/ContactHero";
import CallToAction from "@/sections/home/CTA";

export default function ContactPage() {

    return (

        <main>

            <ContactHero />

            {/* <ContactInfo /> */}

            <ContactFormSection />

            <MapSection />

            <CallToAction/>

        </main>

    )
}