import { motion } from 'framer-motion';

export default function OurWorkHero() {
  return (
    <section className="relative w-full min-h-[60vh] bg-[#431C53] flex flex-col items-center justify-center overflow-hidden pt-36 pb-16">
      

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[18px] font-black uppercase tracking-[0.3em] text-[#fc8806] mb-5 block"
        >
          Visual Portfolio
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-[40px] sm:text-[48px] md:text-[64px] font-black font-heading text-white tracking-tight leading-none mb-6"
        >
          Our <span className="text-[#fc8806] drop-shadow-[0_0_30px_rgba(252,136,6,0.4)]">Work</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8"
        >
          A curated collection of documentaries, corporate films, and brand stories that have created real impact.
        </motion.p>
      </div>

      {/* Wave divider - keeping the same white styling as About us */}
      <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-white translate-y-[1px]">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
