import ClientsHero from '../components/clients/ClientsHero';
import ClientLogoGrid from '../components/clients/ClientLogoGrid';
import ClientExperience from '../components/clients/ClientExperience';
import CinematicCTA from '../components/clients/CinematicCTA';
import SEO from '../components/common/SEO';

export default function Clients() {
  return (
    <div className="w-full bg-white font-sans overflow-hidden">
      <SEO 
        title="Our Clients | Stories Built Together" 
        description="We partner with government bodies, NGOs, corporates & institutions to create visual impact that lasts."
        url="https://visperastudios.in/clients"
      />
      <ClientsHero />
      <ClientLogoGrid />
      <ClientExperience />
      <CinematicCTA />
    </div>
  );
}
