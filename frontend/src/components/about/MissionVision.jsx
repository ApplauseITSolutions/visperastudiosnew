import { motion } from 'framer-motion';
import { Eye, Target } from 'lucide-react';

export default function MissionVision() {
  return (
    <section className="relative w-full flex flex-col md:flex-row overflow-hidden min-h-[400px] md:min-h-[450px] bg-white border-y border-zinc-100">
      
      {/* ─── Custom CSS for the Desktop Diagonal Split ─── */}
      <style>{`
        @media (min-width: 768px) {
          .clip-diagonal {
            clip-path: polygon(0 0, 100% 0, 85% 100%, 0 100%);
          }
        }
      `}</style>

      {/* ─── LEFT: OUR VISION (Purple Gradient, Slanted) ─── */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-full md:w-[60%] bg-gradient-to-br from-[#8E44AD] via-[#431C53] to-[#2C1236] text-white z-20 flex flex-col justify-center p-8 md:p-12 lg:p-20 clip-diagonal drop-shadow-[10px_0_20px_rgba(0,0,0,0.15)]"
      >
        <div className="max-w-md mx-auto md:mr-auto md:ml-auto w-full pr-0 md:pr-16 relative z-10">
          
          <div className="mb-6 flex justify-start">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-md shadow-inner shadow-white/30 hover:scale-110 transition-transform duration-500">
              <Eye className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
          </div>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl font-black font-heading mb-4 tracking-tight uppercase leading-tight drop-shadow-sm">
            Our Vision
          </h2>
          
          <p className="text-white/90 text-base md:text-lg leading-relaxed font-medium">
            Our vision is to empower brands, startups, businesses, and social organizations by bringing their stories to life through creativity, authenticity, and innovation.
          </p>

        </div>
        
        {/* Subtle decorative background rings */}
        <div className="absolute top-[-20%] left-[-10%] w-[300px] h-[300px] border-[40px] border-white/5 rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[10%] w-[200px] h-[200px] border-[20px] border-white/5 rounded-full pointer-events-none" />
      </motion.div>

      {/* ─── RIGHT: OUR MISSION (White, Square) ─── */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-full md:w-[55%] md:absolute md:top-0 md:right-0 md:h-full bg-zinc-50 text-zinc-900 z-10 flex flex-col justify-center p-8 md:p-12 lg:p-20"
      >
        <div className="max-w-md mx-auto md:ml-auto md:mr-auto w-full md:pl-20 relative z-10">
          
          <div className="mb-6 flex justify-start">
            <div className="p-3 bg-[#431C53]/5 rounded-full shadow-inner shadow-[#431C53]/10 hover:scale-110 transition-transform duration-500">
              <Target className="w-8 h-8 text-[#431C53]" strokeWidth={1.5} />
            </div>
          </div>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl font-black font-heading mb-4 tracking-tight uppercase leading-tight text-[#431C53]">
            Our Mission
          </h2>
          
          <p className="text-zinc-600 text-base md:text-lg leading-relaxed font-medium">
            Our mission is to use our expertise in storytelling, videography, photography, digital design, and content marketing to help brands and organizations craft authentic narratives that inspire and engage.
          </p>

        </div>

        {/* Subtle decorative background rings */}
        <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] border-[40px] border-[#431C53]/5 rounded-full pointer-events-none" />
      </motion.div>

    </section>
  );
}
