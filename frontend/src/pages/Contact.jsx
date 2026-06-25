import ContactHero from '../components/contact/ContactHero';
import ContactStats from '../components/contact/ContactStats';
import ContactFormSection from '../components/contact/ContactFormSection';
import ContactSocials from '../components/contact/ContactSocials';
import ContactFAQ from '../components/contact/ContactFAQ';
import ContactMapAndCTA from '../components/contact/ContactMapAndCTA';
import SEO from '../components/common/SEO';

export default function Contact() {
  return (
    <div className="w-full bg-white font-sans overflow-hidden">
      <SEO 
        title="Contact Vispera | Let's Build Your Story" 
        description="Get in touch with Vispera Studios. We are ready to collaborate and bring your brand's vision to life."
        url="https://visperastudios.in/contact"
      />
      <ContactHero />
      <ContactStats />
      <ContactFormSection />
      <ContactSocials />
      <ContactFAQ />
      <ContactMapAndCTA />
    </div>
  );
}
