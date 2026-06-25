import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    id: '01',
    title: 'Discovery & Vision',
    desc: 'We dive deep into your brand’s DNA to uncover the core message and the emotional resonance you want to achieve.',
  },
  {
    id: '02',
    title: 'Creative Strategy',
    desc: 'Our team crafts a bespoke visual narrative, blending cutting-edge cinematic techniques with strategic storytelling.',
  },
  {
    id: '03',
    title: 'Flawless Execution',
    desc: 'From pre-production to the final edit, we handle every detail with relentless precision and artistic flair.',
  }
];

export default function ClientExperience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={containerRef} className="relative w-full py-12 md:py-16 bg-[#431C53] overflow-hidden flex items-center justify-center">
      
      {/* ─── Top & Bottom Wave Dividers ─── */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none rotate-180 z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[40px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[40px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>

      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#431C53]/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#fc8806]/10 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Side: Sticky Title */}
        <div className="lg:w-1/2 w-full lg:sticky top-40 self-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-3">
              <span className="w-12 h-[2px] bg-[#fc8806]" />
              <span className="text-[#fc8806] font-bold tracking-[0.3em] uppercase text-sm">
                The Process
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-4">
              The Art of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fc8806] to-[#ffaa42]">Collaboration</span>
            </h2>
            <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-md font-medium">
              We don’t just take orders; we partner with you. Our collaborative process ensures your vision is elevated through our cinematic expertise, resulting in stories that leave a lasting mark.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Steps */}
        <div className="lg:w-1/2 w-full flex flex-col gap-6 md:gap-4 relative mt-8 lg:mt-0">
          {/* Vertical connecting line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#fc8806]/0 via-[#fc8806]/20 to-[#fc8806]/0" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              className="relative pl-16 md:pl-24 group"
            >
              {/* Step Number Badge */}
              <div className="absolute left-0 md:left-0 top-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#111] border border-white/10 flex items-center justify-center shadow-lg group-hover:border-[#fc8806]/50 group-hover:bg-[#fc8806]/10 transition-colors duration-500 z-10">
                <span className="text-lg md:text-2xl font-black font-heading text-white/50 group-hover:text-[#fc8806] transition-colors duration-500">
                  {step.id}
                </span>
              </div>

              {/* Content Card */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-5 md:p-6 shadow-2xl relative overflow-hidden"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#fc8806]/0 via-[#fc8806]/0 to-[#fc8806]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 font-heading group-hover:text-[#fc8806] transition-colors duration-500">
                  {step.title}
                </h3>
                <p className="text-white/70 text-xs md:text-sm leading-relaxed font-medium">
                  {step.desc}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
