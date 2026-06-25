import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ClientsHero() {
  return (
    <section className="relative w-full min-h-[60vh] bg-[#431C53] flex flex-col items-center justify-center overflow-hidden pt-36 pb-16">
      


      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-black uppercase tracking-[0.5em] text-[#fc8806] mb-5 block"
        >
          Partnerships
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none mb-6 font-heading"
        >
          Trusted By The{' '}
          <span className="text-[#fc8806] drop-shadow-[0_0_30px_rgba(252,136,6,0.4)]">Best</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8"
        >
          We collaborate with visionary organizations, non-profits, and leading brands to create authentic stories that spark meaningful change and inspire action.
        </motion.p>

      </div>

      {/* Wave divider */}
      <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-white translate-y-[1px]">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
