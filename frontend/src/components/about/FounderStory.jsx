import { motion } from 'framer-motion';
import { Users } from 'lucide-react';

export default function FounderStory() {
  return (
    <section className="py-24 bg-zinc-50 relative">
      <div className="max-w-[1250px] w-[92%] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image/Visual Panel */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] bg-gradient-to-tr from-[#431C53] to-[#8E44AD] p-1 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/60 z-10 opacity-70 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="w-full h-full rounded-[1.8rem] bg-cover bg-center bg-[#150F22] flex flex-col items-center justify-center p-8 text-center relative z-20">
                <div className="w-20 h-20 rounded-full border-2 border-[#fc8806] flex items-center justify-center mb-6">
                  <Users className="w-10 h-10 text-[#fc8806]" />
                </div>
                <h4 className="text-xl font-black text-white">Rohit Kumar</h4>
                <span className="text-xs text-[#fc8806] tracking-widest font-black uppercase mt-1">Founder & CEO</span>
              </div>
            </div>
          </motion.div>

          {/* Content Story Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <span className="text-xs md:text-sm font-black uppercase tracking-[0.4em] text-[#fc8806] mb-3">
              THE SPARK & VISION
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-heading tracking-tight text-zinc-900 mb-8">
              How We Started
            </h2>
            
            <div className="space-y-6 text-zinc-600 text-sm md:text-base leading-relaxed">
              <p>
                Vispera was founded on a simple insight: that brands were struggling to capture real human emotion. In a digital world crowded with static templates, we saw an opportunity to make a difference by producing premium documentaries, cinematic brand statements, and interactive 3D platforms.
              </p>
              <p>
                We grew from a boutique filmmaking studio into a full-scale digital creative force, collaborating on major national campaigns, social impact initiatives, and cutting-edge government projects.
              </p>
              <p className="border-l-2 border-[#fc8806] pl-6 italic text-zinc-800">
                "At Vispera, we don't just build or shoot. We craft visual ecosystems that speak to the heart. We believe that creative content has the power to change perspectives."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
