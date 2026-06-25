import AboutHero from '../components/about/AboutHero';
import WhyVispera from '../components/about/WhyVispera';
import CreativeStrategy from '../components/about/CreativeStrategy';
import MissionVision from '../components/about/MissionVision';
import JourneyTimeline from '../components/about/JourneyTimeline';
import TeamSection from '../components/about/TeamSection';

import SEO from '../components/common/SEO';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col w-full bg-white overflow-hidden text-zinc-900 font-sans"
    >
      <SEO 
        title="About Vispera | The Art of Storytelling & Video Production" 
        description="Learn about Vispera Studios, a passionate team of filmmakers, creatives, and strategists dedicated to bringing your brand's vision to life through cinematic storytelling."
        url="https://visperastudios.in/about"
      />
      
      {/* 1. HERO BANNER Section */}
      <AboutHero />

      {/* 2. Why Vispera Studios? Section */}
      <WhyVispera />

      {/* 2.5 Creative Strategy Section */}
      <CreativeStrategy />

      {/* 5. Journey Timeline Section */}
      <JourneyTimeline />

      {/* 3. DNA / Mission & Vision Section */}
      <MissionVision />

      {/* 6. Team Section */}
      <TeamSection />
    </motion.main>
  );
}
