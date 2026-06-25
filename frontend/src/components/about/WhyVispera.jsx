import { motion } from 'framer-motion';
import { Award, Camera } from 'lucide-react';
import image1 from '../../assets/aboutus/image1.png';
import image2 from '../../assets/aboutus/image2.png';

export default function WhyVispera() {
  return (
    <section className="py-24 bg-white border-t border-zinc-100 relative">
      <div className="max-w-[1300px] w-[92%] mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <span className="text-xs md:text-sm font-black uppercase tracking-[0.4em] text-[#fc8806] mb-3 block">
            OUR APPROACH
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-heading tracking-tight text-zinc-900">
            What Sets Us <span className="text-[#fc8806]">Apart</span>
          </h2>
        </div>

        {/* Horizontal Cards Flow Container */}
        <div className="flex gap-6 overflow-x-auto pb-10 pt-4 px-2 snap-x snap-mandatory hide-scrollbar items-center justify-start lg:justify-center w-full">
          
          {/* Card 1: Stories That Create Impact */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0 w-[220px] h-[220px] snap-center bg-[#431C53]/5 border border-[#431C53]/15 rounded-[1.5rem] p-6 flex flex-col justify-center transition-all duration-300 hover:shadow-xl hover:shadow-zinc-100 hover:border-[#431C53]/30"
          >
            <h3 className="text-lg font-black font-heading text-[#431C53] mb-2 leading-tight">
              Stories That <br />Create Impact
            </h3>
            <p className="text-zinc-600 text-[13px] leading-relaxed">
              We turn ideas into meaningful visual stories that connect, inspire, and drive real change.
            </p>
          </motion.div>

          {/* Card 2: Creative Meets Strategy */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex-shrink-0 w-[240px] h-[320px] snap-center bg-zinc-50 border border-zinc-100 rounded-[1.5rem] flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300"
          >
            <div className="p-6">
              <h3 className="text-lg font-black font-heading text-zinc-900 mb-2">
                Creative Meets Strategy.
              </h3>
              <p className="text-zinc-600 text-[13px] leading-relaxed">
                We blend storytelling, design, and digital thinking to craft narratives that truly resonate.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#8E44AD] to-[#431C53] p-6 text-white rounded-t-[1.5rem] flex flex-col items-start gap-3">
              <div className="p-2.5 bg-white/10 rounded-xl">
                <Camera className="w-5 h-5 text-[#fc8806]" />
              </div>
              <h4 className="text-base font-black font-heading leading-tight">
                Your Story, <br />Brought to Life
              </h4>
            </div>
          </motion.div>

          {/* Card 3: Stories That Inspire Change (Image Card) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-shrink-0 w-[240px] h-[320px] snap-center rounded-[1.5rem] overflow-hidden relative group shadow-sm hover:shadow-xl hover:shadow-zinc-300/40 transition-all duration-300"
          >
            <img loading="lazy" src={image1} 
              alt="Stories That Inspire Change" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6" />
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <h3 className="text-lg font-black font-heading text-white leading-tight">
                Stories That <br />Inspire Change
              </h3>
            </div>
          </motion.div>

          {/* Card 4: Quote Overlay Image Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex-shrink-0 w-[240px] h-[280px] snap-center rounded-[1.5rem] overflow-hidden relative group shadow-sm hover:shadow-xl hover:shadow-zinc-300/40 transition-all duration-300"
          >
            <img loading="lazy" src={image2} 
              alt="Every story we tell" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-start" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute top-6 left-6 right-6 z-10">
              <p className="text-white text-xs font-bold leading-relaxed">
                Every story we tell begins with people, emotions, and genuine connection
              </p>
            </div>
          </motion.div>

          {/* Card 5: Built for Purpose-Driven Brands */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-shrink-0 w-[220px] h-[260px] snap-center bg-gradient-to-br from-[#fc8806]/80 to-[#e06b00]/80 rounded-[1.5rem] p-6 flex flex-col justify-between text-white relative overflow-hidden group shadow-sm hover:shadow-xl hover:shadow-orange-200/50 transition-all duration-300"
          >
            {/* Decorative concentric circle vectors in background */}
            <div className="absolute top-[-20%] right-[-20%] w-[120px] h-[120px] border border-white/10 rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute top-[-10%] right-[-10%] w-[120px] h-[120px] border border-white/20 rounded-full pointer-events-none group-hover:scale-105 transition-transform duration-500" />
            
            <div className="relative z-10 w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div className="relative z-10 mt-auto">
              <h3 className="text-xl font-black font-heading leading-tight">
                Built for <br />Purpose-Driven <br />Brands
              </h3>
            </div>
          </motion.div>

        </div>

      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
