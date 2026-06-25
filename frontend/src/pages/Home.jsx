import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import FlightPath from '../components/home/FlightPath';
import HeroScene from '../components/three/HeroScene';
import OurGovernmentProjects from '../components/home/OurGovernmentProjects';
import AboutSection from '../components/home/AboutSection';
import WhyVispera from '../components/home/WhyVispera';
import StoriesWeTold from '../components/home/StoriesWeTold';
import ServicesSection from './Services';
import OurClients from '../components/home/OurClients';
import Awards from '../components/home/Awards';
import Testimonials from '../components/home/Testimonials';
import Contact from '../components/home/Contact';
import Loading from '../components/three/Loading';
import ProjectInquiryModal from '../components/common/ProjectInquiryModal';
import SEO from '../components/common/SEO';

const WordReveal = ({ text, delay = 0, className = "", wordClass = "" }) => {
  const words = text.split(" ");
  return (
    <motion.span
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
            delayChildren: delay,
          },
        },
      }}
      className={`inline-block ${className}`}
    >
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
          }}
          className={`inline-block mr-[0.25em] ${wordClass}`}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

// Keep track of the initial loading state across component mounts (route transitions)
let hasAppLoadedOnce = false;

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(hasAppLoadedOnce);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <SEO 
        title="Vispera Studios | Cinematic Visual Excellence & Corporate Films" 
        description="Pune's premier video production agency specializing in high-end corporate films, compelling documentaries, commercials, and authentic brand storytelling."
      />
      <AnimatePresence>
        {!isLoaded && (
          <Loading 
            onLoadComplete={() => {
              hasAppLoadedOnce = true;
              setIsLoaded(true);
            }} 
          />
        )}
      </AnimatePresence>

      <main className="flex flex-col w-full bg-[#0A0A0A] overflow-hidden">
        
        {/* Hero Section styled EXACTLY like the reference image but Full Screen */}
        <section className="relative min-h-screen w-full text-white flex flex-col items-center justify-center overflow-hidden bg-[#0D0D11] pt-24 sm:pt-20">
          
          {/* 3D WebGL Scene with Local Water Ripple Background */}
          <HeroScene />

          {/* Black overlay on hero background */}
          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />

          {/* Animated Flight Path lines & planes */}
          <FlightPath />

          {/* Centered Content Area - Full Screen Max Width */}
          <div className="max-w-[1250px] w-[92%] mx-auto relative z-30 flex items-center justify-center min-h-[420px] sm:min-h-[500px] md:min-h-[580px] pointer-events-none">
            <div className="w-full max-w-3xl px-3 sm:px-4 py-8 sm:py-12 flex flex-col items-center text-center">
              
              {/* Tagline */}
              {isLoaded && <p className="text-[#fc8806] text-xs sm:text-sm md:text-lg font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-4 sm:mb-6">
                  <WordReveal text="PREMIUM INDIAN CREATIVE STUDIO" delay={0.2} />
                </p>
              }

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] font-heading mb-4 sm:mb-6 max-w-none xl:whitespace-nowrap">
                {isLoaded && (
                  <>
                    <WordReveal text="Revealing the Treasures of the" delay={0.4} />{" "}
                    <WordReveal 
                      text="Universe" 
                      delay={0.8} 
                      className="text-[#fc8806] drop-shadow-[0_0_20px_rgba(252,136,6,0.3)]" 
                    />
                  </>
                )}
              </h1>
              
              {/* Sub-headline / Quote */}
              {isLoaded && (
                <p className="text-white/70 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed max-w-2xl mb-6 sm:mb-8 font-sans font-medium py-1">
                  <WordReveal 
                    text="&quot;We want to wake up in the morning and think the future is going to be great - and that's what being a creative agency is all about. It's about believing in the future and telling stories that matter.&quot;" 
                    delay={1.4} 
                  />
                </p>
              )}

              {/* Action Buttons styled like the screenshot */}
              {isLoaded && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.9, duration: 0.8 }}
                  className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto pointer-events-auto"
                >
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsModalOpen(true)}
                    className="px-7 sm:px-10 py-3 sm:py-4 w-full sm:w-auto bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-xs font-black uppercase tracking-widest rounded-full shadow-lg cursor-pointer"
                  >
                    Get Started
                  </motion.button>
                  
                  <Link to="/our-work" className="w-full sm:w-auto">
                    <motion.button 
                      whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                      whileTap={{ scale: 0.95 }}
                      className="px-7 sm:px-10 py-3 sm:py-4 w-full border border-white/20 hover:border-white/40 text-white text-xs font-black uppercase tracking-widest rounded-full transition-all flex items-center justify-center gap-3 bg-white/5 cursor-pointer"
                    >
                      <span>View Our Work</span>
                    </motion.button>
                  </Link>
                </motion.div>
              )}

            </div>
          </div>

          {/* Bottom Wave graphic accent in purple to split the section exactly like the screenshot */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] fill-current text-[#431C53] scale-y-110">
              <path d="M0,0 C150,90 350,90 500,40 C650,-10 850,-10 1000,40 C1150,90 1250,90 1400,0 L1400,120 L0,120 Z"></path>
            </svg>
            <div className="h-[2px] w-full bg-white" />
          </div>
        </section>

        {/* About Us Section */}
        <AboutSection />

        {/* Why Vispera Studios Section */}
        <WhyVispera />

        {/* Services Section */}
        <ServicesSection limit={4} />

        {/* Government Projects Section */}
        <div id="govt-projects">
          <OurGovernmentProjects />
        </div>

        {/* Our Clients Section */}
        <OurClients />

        {/* Stories We've Told Section */}
        <StoriesWeTold />

        {/* Awards Section */}
        <Awards />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Contact Section */}
        <Contact />

      </main>

      {/* Project Inquiry Modal */}
      <ProjectInquiryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Home;
