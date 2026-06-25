import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Users, Heart, Film, Map } from 'lucide-react';
import cameramanImg from '../../assets/aboutus/cameraman.png';

// Count-up helper component triggered when scrolled into view
function Counter({ value, duration = 1.8 }) {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, amount: 0.1 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    // Extract numerical target
    const numericTarget = parseInt(value, 10);
    if (isNaN(numericTarget)) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, numericTarget, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplayValue(Math.floor(latest));
      },
      onComplete() {
        setDisplayValue(numericTarget);
      }
    });

    return () => controls.stop();
  }, [inView, value, duration]);

  // Extract symbols like "+"
  const suffix = value.replace(/[0-9]/g, '');

  return <span ref={nodeRef}>{displayValue}{suffix}</span>;
}

export default function AboutSection({ showButton = true, buttonText = "Learn More", className = "" }) {
  return (
    <section className={`relative w-full py-20 bg-white overflow-hidden border-t border-black/5 ${className}`}>
      
      {/* Decorative background vectors in purple/yellow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#431C53]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#fc8806]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Cameraman Image */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* Soft decorative glow */}
              <div className="w-[340px] h-[340px] rounded-full bg-gradient-to-br from-[#431C53]/10 to-[#fc8806]/20 blur-[60px]" />
            </div>
            
            {/* The cameraman image from assets with premium scroll-in animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="relative z-10 max-w-full h-auto flex items-center justify-center"
            >
              <img loading="lazy" src={cameramanImg} 
                alt="Photographer taking a photo" 
                className="max-w-full max-h-[560px] object-contain drop-shadow-[0_15px_30px_rgba(67,28,83,0.15)]"
              />
            </motion.div>
          </div>

          {/* Right Column: Copy and Quote */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center items-center text-center lg:items-start lg:text-left">
            
            {/* Tagline */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[18px] font-black uppercase tracking-[0.3em] text-[#fc8806] mb-4"
            >
              ABOUT VISPERA STUDIOS
            </motion.p>

            {/* Giant Creative Quote */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-[28px] sm:text-[36px] md:text-[48px] font-black text-black tracking-tight font-heading leading-tight mb-8"
            >
              “ We believe every story <br className="hidden sm:inline" />
              <span className="text-[#fc8806]">
                deserves to be told
              </span> ”
            </motion.h2>

            {/* Descriptive Content */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-black/80 text-base md:text-lg font-medium leading-relaxed mb-6"
            >
              Welcome to <span className="font-bold text-[#431C53]">Vispera Studios Private Limited</span>, where ideas transform into powerful stories.
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-black/60 text-sm md:text-base leading-relaxed mb-10"
            >
              We are a passionate team of storytellers, filmmakers, designers, and digital experts, helping startups, businesses, and organizations craft their digital identity through stunning visuals and authentic narratives.
            </motion.p>

            {/* Action Button */}
            {showButton && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="w-full flex justify-center lg:justify-start"
              >
                <Link to="/about" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(67, 28, 83, 0.25)" }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 w-full sm:w-auto bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-xs font-black uppercase tracking-widest rounded-full transition-all cursor-pointer"
                  >
                    {buttonText}
                  </motion.button>
                </Link>
              </motion.div>
            )}

          </div>

        </div>

        {/* Stats Container with Purple Background */}
        <div className="mt-16 p-8 md:p-12 bg-gradient-to-r from-[#431C53] to-[#2C1236] rounded-[2.5rem] relative overflow-hidden shadow-xl border border-white/5">
          {/* Soft background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#fc8806]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 relative z-10">
            {[
              { number: "8+", label: "Years of Experience", icon: Calendar },
              { number: "100+", label: "Clients Served", icon: Users },
              { number: "50+", label: "NGOs & Social Impact", icon: Heart },
              { number: "500+", label: "Creative Assets Delivered", icon: Film },
              { number: "15+", label: "States Covered", icon: Map }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.02
                  }}
                  className="group flex flex-col items-center text-center p-8 bg-white rounded-3xl transition-all duration-300 relative overflow-hidden w-full xs:w-[calc(50%-12px)] md:w-[calc(33.33%-16px)] lg:flex-1"
                >
                  {/* Left bracket [ */}
                  <div className="absolute top-2 bottom-2 left-4 w-3 border-l-2 border-t-2 border-b-2 border-[#431C53]/20 group-hover:border-[#431C53] transition-all duration-300 rounded-l-md pointer-events-none" />

                  {/* Right bracket ] */}
                  <div className="absolute top-2 bottom-2 right-4 w-3 border-r-2 border-t-2 border-b-2 border-[#431C53]/20 group-hover:border-[#431C53] transition-all duration-300 rounded-r-md pointer-events-none" />

                  {/* Signature Purple Icon Container */}
                  <div className="p-4 rounded-2xl text-[#431C53] bg-[#431C53]/5 group-hover:bg-[#431C53] group-hover:text-white mb-6 flex items-center justify-center transition-all duration-300 transform group-hover:scale-110">
                    <Icon className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  
                  <span className="text-3xl md:text-4xl font-bold text-slate-950 mb-3 tracking-tight font-heading group-hover:text-[#431C53] transition-colors duration-300">
                    <Counter value={stat.number} />
                  </span>
                  
                  <span className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest leading-relaxed max-w-[150px]">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
