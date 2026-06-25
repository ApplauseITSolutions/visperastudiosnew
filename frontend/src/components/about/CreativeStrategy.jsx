import { motion } from 'framer-motion';

export default function CreativeStrategy() {
  return (
    <section className="relative w-full py-10 md:py-16 bg-[#431C53] overflow-hidden flex flex-col items-center justify-center">
      
      {/* ─── Top & Bottom Wave Dividers ─── */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none rotate-180">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[40px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[40px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>

      {/* ─── Animated Ambient Glows ─── */}
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.7, 0.4],
          x: [0, 60, 0],
          y: [0, -40, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[-5%] w-[450px] h-[450px] bg-[#fc8806]/20 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.4, 1],
          opacity: [0.4, 0.8, 0.4],
          x: [0, -70, 0],
          y: [0, 50, 0]
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[5%] right-[-5%] w-[500px] h-[500px] bg-[#8E44AD]/30 rounded-full blur-[120px] pointer-events-none" 
      />

      {/* Floating Sparkles / Particles */}
      <motion.div 
        animate={{ y: [0, -100], opacity: [0, 1, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 0 }}
        className="absolute top-[30%] left-[20%] w-2 h-2 rounded-full bg-[#fc8806] blur-[2px]"
      />
      <motion.div 
        animate={{ y: [0, -150], opacity: [0, 1, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 2 }}
        className="absolute bottom-[40%] right-[30%] w-3 h-3 rounded-full bg-[#8E44AD] blur-[2px]"
      />
      <motion.div 
        animate={{ y: [0, -80], opacity: [0, 1, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: 4 }}
        className="absolute top-[60%] left-[40%] w-2 h-2 rounded-full bg-white blur-[1px]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full mt-2">
        
        {/* ─── Heading ─── */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="inline-block"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="h-px w-8 bg-[#fc8806]" />
              <span className="text-xs md:text-sm font-black uppercase tracking-[0.5em] text-[#fc8806]">
                Our Philosophy
              </span>
              <span className="h-px w-8 bg-[#fc8806]" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight flex flex-wrap items-center justify-center gap-x-3">
              <span>Creative Strategy</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fc8806] to-[#f39c12] italic font-serif font-light">
                For The Digital Age
              </span>
            </h2>
          </motion.div>
        </div>

        {/* ─── Content Cards (Side-by-Side) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative items-stretch">
          
          {/* Card 1: Left */}
          <motion.div 
            initial={{ opacity: 0, x: -60, rotateY: 15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 shadow-[0_30px_60px_rgba(0,0,0,0.3)] relative z-20 group hover:bg-white/10 transition-colors duration-500 h-full flex flex-col justify-center"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#fc8806]/10 rounded-bl-full z-0 pointer-events-none group-hover:scale-110 transition-transform duration-500" />
            <svg className="w-10 h-10 text-[#fc8806] mb-4 opacity-80" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <p className="text-white text-base md:text-lg font-medium leading-relaxed relative z-10 font-serif italic">
              "In today’s fast-moving world, brands don’t just need presence - they need connection. From cinematic video production and website development to social media management and branding, Vispera Studios delivers strategic creative solutions that inspire engagement and drive growth."
            </p>
          </motion.div>

          {/* Card 2: Right */}
          <motion.div 
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.4 }}
            className="bg-[#fc8806]/50 rounded-[2rem] p-6 shadow-[0_30px_60px_rgba(252,136,6,0.1)] relative z-30 group overflow-hidden hover:bg-[#fc8806]/60 hover:scale-[1.02] transition-all duration-500 h-full flex flex-col justify-center"
          >
            {/* Concentric rings background */}
            <div className="absolute top-[-20%] right-[-20%] w-[200px] h-[200px] border border-white/20 rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute top-[-10%] right-[-10%] w-[200px] h-[200px] border border-white/30 rounded-full pointer-events-none group-hover:scale-105 transition-transform duration-700" />
            
            <h3 className="text-xl md:text-2xl font-black font-heading text-white leading-tight mb-4 relative z-10">
              Built on Passion, <br />Powered by Excellence
            </h3>
            <p className="text-white/90 text-[15px] leading-relaxed relative z-10 font-medium">
              With years of experience and a relentless focus on detail, we bring clarity, creativity, and impact to every project. At Vispera Studios, every story we tell, every brand we build, and every idea we shape is fueled by purpose - and designed to leave a lasting impression.
            </p>
            
            <div className="mt-6 flex gap-2 relative z-10">
              <span className="w-10 h-1 bg-white/50 rounded-full" />
              <span className="w-2 h-1 bg-white/50 rounded-full" />
              <span className="w-2 h-1 bg-white/50 rounded-full" />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
