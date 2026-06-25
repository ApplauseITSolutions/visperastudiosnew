import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Loading({ onLoadComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            if (onLoadComplete) onLoadComplete();
          }, 500);
          return 100;
        }
        // Realistic step speed simulation
        const diff = Math.floor(Math.random() * 6) + 3;
        return Math.min(prev + diff, 100);
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onLoadComplete]);

  // Generate simple random particles for a premium floating particles effect
  const particles = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: Math.random() * 4 + 4,
  }));

  const letterVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  const brandName = "VISPERA";
  const brandSub = "STUDIOS";

  return (
    <div className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center overflow-hidden font-sans select-none">
      
      {/* Background radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(67,28,83,0.06)_0%,transparent_70%)]" />

      {/* Floating particles trail */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-gradient-to-tr from-[#431C53] to-[#8E44AD]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              opacity: 0.15,
              filter: 'blur(1px)',
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Decorative Rotating Mandala Pattern (subtle outline using #431C53) */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center">
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="w-[90vw] h-[90vw] max-w-[800px] max-h-[800px]"
          viewBox="0 0 200 200"
          fill="none"
          stroke="#431C53"
          strokeWidth="0.3"
        >
          <circle cx="100" cy="100" r="95" />
          <circle cx="100" cy="100" r="75" strokeDasharray="3,3" />
          <circle cx="100" cy="100" r="55" />
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 360) / 36;
            return (
              <line
                key={i}
                x1="100"
                y1="100"
                x2={100 + 95 * Math.cos((angle * Math.PI) / 180)}
                y2={100 + 95 * Math.sin((angle * Math.PI) / 180)}
              />
            );
          })}
        </motion.svg>
      </div>

      {/* Loading Box Container */}
      <div className="relative flex flex-col items-center z-10">
        
        {/* Brand Text Staggered Reveal */}
        <div className="mb-10 flex flex-col items-center">
          <div className="flex gap-1.5 overflow-hidden">
            {brandName.split("").map((char, idx) => (
              <motion.span
                key={idx}
                custom={idx}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="text-slate-900 text-3xl md:text-5xl font-black tracking-widest font-heading"
              >
                {char}
              </motion.span>
            ))}
            <span className="w-3" />
            {brandSub.split("").map((char, idx) => (
              <motion.span
                key={idx}
                custom={idx + brandName.length}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="text-[#431C53] text-3xl md:text-5xl font-black tracking-widest font-heading"
              >
                {char}
              </motion.span>
            ))}
          </div>
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 80, opacity: 0.6 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="h-[1px] bg-[#fc8806] mt-3"
          />
        </div>

        {/* Circular Progress Ring */}
        <div className="relative w-40 h-40 flex items-center justify-center mb-8">
          
          {/* Outer glowing aura */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#431C53] to-transparent opacity-10 blur-xl animate-spin-slow" />
          
          <svg className="w-full h-full transform -rotate-90">
            <defs>
              <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#431C53" />
                <stop offset="100%" stopColor="#8E44AD" />
              </linearGradient>
            </defs>
            <circle
              cx="80"
              cy="80"
              r="66"
              stroke="rgba(255, 255, 255, 0.02)"
              strokeWidth="3"
              fill="transparent"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="66"
              stroke="url(#purpleGrad)"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={414.69} // 2 * pi * r (r=66)
              animate={{
                strokeDashoffset: 414.69 - (414.69 * progress) / 100
              }}
              transition={{ ease: "easeOut" }}
              className="drop-shadow-[0_0_10px_rgba(142,68,173,0.6)]"
              strokeLinecap="round"
            />
          </svg>

          {/* Glowing Purple Counter Number */}
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-black font-heading text-slate-950 tracking-tighter">
              {progress}
            </span>
            <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#8E44AD] mt-0.5">
              Percent
            </span>
          </div>
        </div>

        {/* Delicate Progress indicator bar */}
        <div className="w-56 h-[3px] bg-black/5 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-[#fc8806]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        <span className="text-slate-500 text-[9px] font-bold uppercase tracking-[0.3em] mt-5">
          Connecting to Creative Feed
        </span>
      </div>

    </div>
  );
}
