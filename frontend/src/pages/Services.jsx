import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ServicesHero from '../components/services/ServicesHero';
import SEO from '../components/common/SEO';

// Import downloaded local assets
import service1 from '../assets/services/service1.png';
import service2 from '../assets/services/service2.png';
import service3 from '../assets/services/service3.png';
import service4 from '../assets/services/service4.png';
import service8 from '../assets/services/service8.png';
import service9 from '../assets/services/service9.png';

const servicesData = [
  {
    id: 1,
    slug: 'visual-storytelling',
    title: "Visual Storytelling & Content Production",
    image: service1,
  },
  {
    id: 2,
    slug: 'photography',
    title: "Photography & Brand Imaging",
    image: service2,
  },
  {
    id: 3,
    slug: 'social-media',
    title: "Social Media Strategy & Management",
    image: service3,
  },
  {
    id: 4,
    slug: 'web-development',
    title: "Web Development & Digital Presence",
    image: service4,
  },
  {
    id: 5,
    slug: 'graphic-design',
    title: "Graphic Design & Brand Identity",
    image: service8,
  },
  {
    id: 6,
    slug: 'digital-marketing',
    title: "Digital Marketing & Content Strategy",
    image: service9,
  }
];

export default function Services({ limit }) {
  const navigate = useNavigate();

  const displayServices = limit ? servicesData.slice(0, limit) : servicesData;

  return (
    <div className="w-full bg-[#FAFAFC] text-slate-900 pb-16 relative overflow-hidden font-sans">
      {!limit && (
        <SEO 
          title="Our Services | End-to-End Production & Creative Strategy" 
          description="Explore Vispera Studios' services, ranging from Corporate and Documentary films to Post-Production, Motion Graphics, and Animation."
          url="https://visperastudios.in/services"
        />
      )}
      {!limit && <ServicesHero />}
      
      {/* Volumetric Floating Purple Clouds / Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{
            x: [0, 80, -40, 0],
            y: [0, 50, 80, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#431C53]/5 rounded-full blur-[160px]"
        />
        <motion.div 
          animate={{
            x: [0, -60, 50, 0],
            y: [0, 80, -30, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-[#8E44AD]/4 rounded-full blur-[150px]"
        />
      </div>

      {/* Grid Pattern Accent overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 pt-12">
        
        {/* Title for Home Page section */}
        {limit && (
          <div className="text-center mb-16 relative z-10">
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#fc8806] text-sm md:text-base font-black uppercase tracking-[0.3em] mb-4"
            >
              Our Services
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-black text-[#431C53] font-heading tracking-tight mb-6"
            >
              Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fc8806] to-[#ffaa42]">Solutions</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 text-lg font-medium max-w-2xl mx-auto leading-relaxed"
            >
              Explore how we help brands visually communicate their stories to the world.
            </motion.p>
          </div>
        )}

        {/* Grid Service Cards matching reference image layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              onClick={() => navigate(`/services/${service.slug}`)}
              className="group cursor-pointer bg-white border border-black/[0.04] rounded-3xl overflow-hidden transition-all duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex flex-col"
            >
              {/* Full-width Image Area */}
              <div className="w-full aspect-[4/3] bg-slate-50 overflow-hidden relative border-b border-slate-50">
                <img loading="lazy" src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ease-out z-10"
                />
              </div>

              {/* Title Area at bottom in orange */}
              <div className="px-6 py-4 bg-white text-left overflow-hidden">
                <h3 className="text-sm md:text-base lg:text-lg font-extrabold text-[#fc8806] tracking-wide whitespace-nowrap truncate">
                  {service.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* See More Button */}
        {limit && (
          <div className="mt-12 mb-4 flex justify-center">
            <motion.button 
              onClick={() => { window.scrollTo(0, 0); navigate('/services'); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest text-[#fc8806] border-2 border-[#fc8806]/30 hover:border-[#fc8806] hover:bg-[#fc8806]/10 transition-all duration-300 shadow-md cursor-pointer"
            >
              See All Services
            </motion.button>
          </div>
        )}

      </div>
    </div>
  );
}
