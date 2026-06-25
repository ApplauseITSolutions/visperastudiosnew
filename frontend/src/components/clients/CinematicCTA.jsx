import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CinematicCTA() {
  return (
    <>
      {/* Wave divider - Dark Purple to White CTA */}
      <div className="w-full overflow-hidden leading-none pointer-events-none bg-white">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[40px] fill-[#431C53]">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>

      {/* ── CINEMATIC FULL-WIDTH CTA ─────────────────────────────── */}
      <section className="w-full relative overflow-hidden bg-white py-16 md:py-20 flex flex-col items-center justify-center">
        
        {/* CSS keyframe for slow scrolling text */}
        <style>{`
          @keyframes scroll-text {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>

        {/* Giant Scrolling Background Text */}
        <div className="absolute top-1/2 -translate-y-1/2 w-[200vw] flex overflow-hidden opacity-[0.03] select-none pointer-events-none z-0">
          <div className="flex w-max" style={{ animation: 'scroll-text 40s linear infinite' }}>
            <span className="text-[12vw] font-black text-black whitespace-nowrap">
              LET'S WORK TOGETHER • LET'S WORK TOGETHER • LET'S WORK TOGETHER •&nbsp;
            </span>
            <span className="text-[12vw] font-black text-black whitespace-nowrap">
              LET'S WORK TOGETHER • LET'S WORK TOGETHER • LET'S WORK TOGETHER •&nbsp;
            </span>
          </div>
        </div>

        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#fc8806]/10 rounded-full blur-[100px] pointer-events-none z-0" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#8E44AD]/10 rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 font-heading tracking-tight mb-4">
              Have A Story <br className="md:hidden" />
              <span className="text-[#fc8806] italic font-serif font-light">To Tell?</span>
            </h2>
            <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto uppercase tracking-[0.2em] font-bold">
              Let's Bring It To Life
            </p>
          </motion.div>

          <Link to="/contact">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative group cursor-pointer w-32 h-32 md:w-40 md:h-40 flex items-center justify-center rounded-full bg-transparent border border-slate-300 hover:border-transparent transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-[#fc8806] rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 ease-out z-0 shadow-xl" />
              
              <div className="relative z-10 flex flex-col items-center text-slate-800 group-hover:text-white transition-colors duration-300">
                <span className="text-sm md:text-base font-black uppercase tracking-widest mb-1">Pitch Us</span>
                <svg className="w-5 h-5 md:w-6 md:h-6 -rotate-45 group-hover:rotate-0 transition-transform duration-500 delay-100" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>

              {/* Circling text ring */}
              <div className="absolute inset-[-15px] rounded-full border border-dashed border-slate-300 animate-[spin_10s_linear_infinite] group-hover:border-[#fc8806]/50" />
            </motion.div>
          </Link>
        </div>
      </section>
    </>
  );
}
