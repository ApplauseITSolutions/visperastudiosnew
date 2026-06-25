import { motion } from 'framer-motion';

export default function ContactSocials() {
  return (
    <section className="relative w-full pt-24 pb-12 bg-gradient-to-br from-[#431C53] to-[#2D1338] overflow-hidden">
      {/* Top Wave Divider (White to Purple) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none rotate-180 z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#fc8806]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize: '28px 28px' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-8"
        >
          <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-black text-[#fc8806] mb-3 uppercase tracking-wider font-heading drop-shadow-md">
            Stay Connected
          </h2>
          <p className="text-base sm:text-lg md:text-2xl font-bold text-white max-w-3xl leading-snug">
            Follow Our Work on LinkedIn
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-[3px] bg-[#fc8806] mt-6 rounded-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="group bg-white border border-white/5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] transition-all duration-300 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left — White info panel */}
            <div className="relative p-6 md:p-8 flex flex-col justify-between min-h-[320px]">
              <div className="absolute bottom-6 right-6 opacity-[0.05] pointer-events-none">
                <svg className="w-40 h-40" fill="#431C53" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fc8806] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#fc8806]" />
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-[0.35em] text-[#fc8806]">Active &amp; Posting</span>
                </div>
                <div className="p-3 rounded-2xl text-[#431C53] bg-[#431C53]/5 group-hover:bg-[#431C53] group-hover:text-white transition-all duration-300 inline-flex mb-3">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight leading-snug mb-4 group-hover:text-[#431C53] transition-colors duration-300">
                  We Share Stories Worth <span className="text-[#fc8806]">Telling.</span>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5 max-w-sm">
                  From cinematic project reveals to creative process deep-dives — follow Vispera Studios on LinkedIn and stay inspired.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['#FilmProduction', '#BrandStorytelling', '#VisualContent', '#CreativeAgency', '#VisperaStudios'].map((tag) => (
                    <span key={tag} className="px-3 py-1 text-[11px] font-bold text-slate-500 border border-slate-200 rounded-full hover:border-[#431C53] hover:text-[#431C53] transition-all duration-300 cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <motion.a
                href="https://www.linkedin.com/company/vispera-studios"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 self-start px-7 py-4 bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-sm font-black uppercase tracking-widest rounded-full shadow-[0_8px_20px_rgba(67,28,83,0.35)] hover:shadow-[0_12px_30px_rgba(67,28,83,0.5)] transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                Follow on LinkedIn
              </motion.a>
            </div>

            {/* Right — Purple visual panel */}
            <div className="relative bg-gradient-to-br from-[#431C53] to-[#2D1338] p-6 md:p-8 flex flex-col justify-center items-center overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#fc8806]/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#8E44AD]/20 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {[1, 2, 3].map((r) => (
                  <div
                    key={r}
                    className="absolute rounded-full border border-white/10 animate-ping"
                    style={{
                      width:  `${r * 160}px`,
                      height: `${r * 160}px`,
                      animationDuration: `${2 + r * 0.7}s`,
                      animationDelay:    `${r * 0.5}s`,
                      opacity: 0.12,
                    }}
                  />
                ))}
              </div>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-20 h-20 rounded-3xl bg-gradient-to-br from-[#fc8806] to-[#e07000] flex items-center justify-center shadow-[0_10px_40px_rgba(252,136,6,0.3)] mb-5"
              >
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </motion.div>
              <div className="relative z-10 text-center">
                <p className="text-white font-black text-2xl mb-1">Vispera Studios</p>
                <p className="text-white/60 text-sm mb-4">Creative Agency · Sinnar, Maharashtra</p>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  {[
                    { label: 'Followers', val: '1.2K+' },
                    { label: 'Posts',     val: '200+'  },
                    { label: 'Projects',  val: '150+'  },
                  ].map((st) => (
                    <div key={st.label} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-center">
                      <p className="text-[#fc8806] font-black text-sm">{st.val}</p>
                      <p className="text-white/50 text-[10px] uppercase tracking-wider">{st.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Wave Divider (Purple to White) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
