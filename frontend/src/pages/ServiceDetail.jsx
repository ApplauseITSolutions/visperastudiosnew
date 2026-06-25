import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesDetailData } from '../data/servicesDetail';

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const service = servicesDetailData.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFC]">
        <div className="text-center">
          <h1 className="text-4xl font-black text-slate-900 mb-4">Service Not Found</h1>
          <Link to="/services" className="text-[#431C53] font-bold underline">Back to Services</Link>
        </div>
      </div>
    );
  }

  const titleWords = service.title.split(' ');
  const lastWord = titleWords.pop();
  const restOfTitle = titleWords.join(' ');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-white font-sans overflow-hidden min-h-screen"
    >

      {/* ── HERO BANNER (same style as Services page header) ── */}
      <section className="relative w-full min-h-[60vh] bg-[#431C53] flex flex-col items-center justify-center overflow-hidden pt-36 pb-16">



        {/* Subtle ambient glow */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#fc8806]/15 rounded-full blur-[120px] pointer-events-none"
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">

          {/* Back button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => navigate('/services')}
            className="flex items-center gap-2 text-white/50 hover:text-white text-xs font-bold uppercase tracking-widest mb-8 transition-colors group mx-auto"
          >
            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            All Services
          </motion.button>

          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-black uppercase tracking-[0.5em] text-[#fc8806] mb-5 block"
          >
            {service.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none mb-6 font-heading"
          >
            {restOfTitle}{' '}
            <span className="text-[#fc8806] drop-shadow-[0_0_30px_rgba(252,136,6,0.4)]">{lastWord}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto italic"
          >
            "{service.tagline}"
          </motion.p>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-white translate-y-[1px]">
            <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* ── MASONRY GALLERY / COMING SOON ── */}
      {service.gallery && service.gallery.length > 0 ? (
        <div className="relative w-full bg-white overflow-hidden">
          
          {/* NEW Creative Background Animations (Light Leaks & Viewfinder) */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            
            {/* Soft Light Leaks (Animated Orbs) */}
            <motion.div 
              animate={{ 
                x: [0, 100, -50, 0], 
                y: [0, -100, 50, 0],
                scale: [1, 1.2, 0.9, 1]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-[#fc8806] opacity-[0.03] rounded-full blur-[120px]"
            />
            <motion.div 
              animate={{ 
                x: [0, -120, 80, 0], 
                y: [0, 150, -80, 0],
                scale: [1, 1.1, 1.3, 1]
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-[#431C53] opacity-[0.04] rounded-full blur-[150px]"
            />

            {/* Subtle Viewfinder / Focus Bracket Accents */}
            <div className="absolute top-[5%] left-[5%] w-24 h-24 border-t-[1px] border-l-[1px] border-[#431C53] opacity-[0.1]" />
            <div className="absolute top-[5%] right-[5%] w-24 h-24 border-t-[1px] border-r-[1px] border-[#431C53] opacity-[0.1]" />
            <div className="absolute bottom-[5%] left-[5%] w-24 h-24 border-b-[1px] border-l-[1px] border-[#431C53] opacity-[0.1]" />
            <div className="absolute bottom-[5%] right-[5%] w-24 h-24 border-b-[1px] border-r-[1px] border-[#431C53] opacity-[0.1]" />
            
            {/* Center Focus Crosshair */}
            <motion.div 
              animate={{ opacity: [0.02, 0.08, 0.02] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              <div className="w-[1px] h-8 bg-[#431C53] absolute"></div>
              <div className="w-8 h-[1px] bg-[#431C53] absolute"></div>
            </motion.div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16">
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6">
              {service.gallery.map((img, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                  className="mb-4 sm:mb-6 break-inside-avoid inline-block w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-black/5 hover:shadow-2xl transition-all duration-300 group"
                >
                  <img loading="lazy" src={img} 
                    alt={`${service.title} gallery ${index + 1}`} 
                    className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full flex items-center justify-center py-32">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-5xl font-black text-slate-300 font-heading tracking-tight">Coming Soon...</h2>
            <p className="text-slate-400 mt-4 max-w-md mx-auto">We are currently curating the best moments for this service. Check back later!</p>
          </motion.div>
        </div>
      )}

    </motion.div>
  );
}
