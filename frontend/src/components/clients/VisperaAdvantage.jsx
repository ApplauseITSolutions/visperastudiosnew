import { motion } from 'framer-motion';

// Background images for cards
import img1 from '../../assets/clients/img1.png';
import img2 from '../../assets/clients/img2.png';
import img3 from '../../assets/clients/img3.png';

export default function VisperaAdvantage() {
  return (
    <>
      {/* Wave divider - White to Dark Purple */}
      <div className="w-full overflow-hidden leading-none pointer-events-none rotate-180 bg-[#431C53]">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[40px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>

      {/* ── THE VISPERA ADVANTAGE ──────────────────────────── */}
      <section className="relative w-full py-24 bg-[#431C53] overflow-hidden">
        
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#fc8806]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-[#fc8806]/10 rounded-full blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[14px] font-black uppercase tracking-[0.5em] text-[#fc8806] mb-4 block"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[32px] sm:text-[42px] md:text-[54px] font-black font-heading text-white tracking-tight leading-none mb-16"
          >
            The Vispera <span className="text-[#fc8806]">Advantage</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group relative border border-white/10 rounded-[2rem] p-8 md:p-10 text-left hover:border-[#fc8806]/50 hover:-translate-y-2 transition-all duration-500 overflow-hidden bg-cover bg-center shadow-lg"
              style={{ backgroundImage: `url(${img1})` }}
            >
              {/* Dark Overlay for legibility */}
              <div className="absolute inset-0 bg-black/70 group-hover:bg-black/50 transition-colors duration-500 z-0" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#fc8806]/30 rounded-bl-[100px] z-0 transition-transform duration-500 group-hover:scale-110" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#fc8806] flex items-center justify-center mb-8 shadow-[0_10px_20px_rgba(252,136,6,0.3)] group-hover:-translate-y-2 transition-transform duration-500">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Authentic Narratives</h3>
                <p className="text-white/80 leading-relaxed font-medium">We dig deep to find the human element in every project, ensuring your message resonates emotionally with your audience and stakeholders.</p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group relative border border-white/10 rounded-[2rem] p-8 md:p-10 text-left hover:border-[#fc8806]/50 hover:-translate-y-2 transition-all duration-500 overflow-hidden bg-cover bg-center shadow-lg"
              style={{ backgroundImage: `url(${img2})` }}
            >
              {/* Dark Overlay for legibility */}
              <div className="absolute inset-0 bg-black/70 group-hover:bg-black/50 transition-colors duration-500 z-0" />
              <div className="absolute top-0 left-0 w-32 h-32 bg-[#fc8806]/30 rounded-br-[100px] z-0 transition-transform duration-500 group-hover:scale-110" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#fc8806] flex items-center justify-center mb-8 shadow-[0_10px_20px_rgba(252,136,6,0.3)] group-hover:-translate-y-2 transition-transform duration-500">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Cinematic Excellence</h3>
                <p className="text-white/80 leading-relaxed font-medium">Utilizing state-of-the-art equipment and Hollywood-grade production techniques to deliver visually stunning and polished films.</p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="group relative border border-white/10 rounded-[2rem] p-8 md:p-10 text-left hover:border-[#fc8806]/50 hover:-translate-y-2 transition-all duration-500 overflow-hidden bg-cover bg-center shadow-lg"
              style={{ backgroundImage: `url(${img3})` }}
            >
              {/* Dark Overlay for legibility */}
              <div className="absolute inset-0 bg-black/70 group-hover:bg-black/50 transition-colors duration-500 z-0" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#fc8806]/30 rounded-tr-[100px] z-0 transition-transform duration-500 group-hover:scale-110" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#fc8806] flex items-center justify-center mb-8 shadow-[0_10px_20px_rgba(252,136,6,0.3)] group-hover:-translate-y-2 transition-transform duration-500">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Real-World Impact</h3>
                <p className="text-white/80 leading-relaxed font-medium">Our content is designed not just to be seen, but to drive measurable action, inspire policy changes, and build brand loyalty.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
