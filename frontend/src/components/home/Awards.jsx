import { motion } from 'framer-motion';
import frameRewardImg from '../../assets/awards/frame-reward.png';

const awardsList = [
  {
    id: 1,
    title: "1st Prize In Atal Bhujal Best Informative Films",
    year: "2023",
  },
  {
    id: 2,
    title: "Award For State Government's Best Covid-19 Awareness Video",
    year: "2021",
  },
  {
    id: 3,
    title: "Employee Of The Year – Content Creation Award, Yuva Mitra",
    year: "2022",
  }
];

export default function Awards() {
  return (
    <section className="relative w-full py-28 bg-[#FAFAFC] overflow-hidden font-sans">
      
      {/* Highly Creative Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        
        {/* Massive scrolling watermark */}
        <motion.div 
          animate={{ x: ['-20%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear", repeatType: "mirror" }}
          className="absolute top-[10%] left-0 whitespace-nowrap text-[25vw] font-black tracking-tighter opacity-[0.08] text-[#431C53] select-none"
        >
          VISPERA AWARDS VISPERA AWARDS
        </motion.div>

        {/* Drifting glowing orbs */}
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -right-[5%] w-[600px] h-[600px] bg-gradient-to-br from-[#431C53]/[0.06] to-transparent rounded-full blur-[80px]" 
        />
        <motion.div 
          animate={{ x: [0, -100, 0], y: [0, -50, 0], scale: [1, 1.5, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[10%] -left-[5%] w-[600px] h-[600px] bg-gradient-to-tr from-[#fc8806]/[0.06] to-transparent rounded-full blur-[80px]" 
        />
        
        {/* Floating geometric particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            animate={{ 
              y: [0, -150, 0], 
              rotate: [0, 180, 360],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{
              duration: 12 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
            className="absolute pointer-events-none"
            style={{
              left: `${10 + i * 11}%`,
              top: `${80 - (i % 4) * 20}%`,
              width: i % 2 === 0 ? '40px' : '20px',
              height: i % 2 === 0 ? '40px' : '20px',
              borderRadius: i % 3 === 0 ? '50%' : '20%',
              border: `2px solid ${i % 2 === 0 ? '#431C53' : '#fc8806'}`,
              opacity: 0.15
            }}
          />
        ))}

        {/* Subtle dot pattern grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoNjcsIDI4LCA4MywgMC4wNCkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,white_0%,transparent_80%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[18px] font-black uppercase tracking-[0.45em] text-[#fc8806] mb-4 block">
            AWARDS
          </span>
          <h2 className="text-[28px] sm:text-[36px] md:text-[48px] font-black font-heading text-slate-900 tracking-tight mb-4">
            Vispera Awards <span className="text-[#fc8806]">Showcase</span>
          </h2>
          <p className="text-slate-500 text-sm tracking-wide uppercase font-bold">Recognized for Our Work</p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-stretch">
          
          {/* Left Column: Image (No animation) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col justify-center items-center h-full w-full"
          >
            {/* Frame Reward Image - Static */}
            <div className="relative w-full h-full flex items-center justify-center">
              
              {/* Glowing aura behind the image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#431C53] via-[#8E44AD] to-[#fc8806] rounded-full blur-[70px] opacity-15" />
              
              {/* Static decorative geometric rings */}
              <div className="absolute -top-8 -left-8 w-32 h-32 border-2 border-dashed border-[#fc8806]/30 rounded-full z-0" />
              <div className="absolute -bottom-10 -right-10 w-48 h-48 border border-[#431C53]/15 rounded-full z-0" />

              {/* The static award image */}
              <img loading="lazy" src={frameRewardImg} 
                alt="Award Frame" 
                className="w-full max-w-[350px] sm:max-w-[450px] lg:w-[120%] lg:max-w-none h-auto object-contain relative z-20 drop-shadow-[0_40px_60px_rgba(67,28,83,0.25)] filter contrast-[1.05]"
              />
            </div>
          </motion.div>

          {/* Right Column: Alternating Awards Zigzag */}
          <div className="flex flex-col gap-6 w-full max-w-[550px] mx-auto lg:mx-0 relative">
            
            {/* Invisible center spine guide for alignment */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-transparent -translate-x-1/2 hidden sm:block" />

            {awardsList.map((award, index) => {
              const isRight = index % 2 === 0;

              return (
                <motion.div 
                  key={award.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`w-full flex ${isRight ? 'justify-end' : 'justify-start'}`}
                >
                                   {isRight ? (
                    // RIGHT FACING ITEM (01, 03) - Number on left, Pill on right
                    <div className="flex items-center relative group w-full sm:w-[90%] md:w-[400px] mx-auto lg:mx-0 lg:-ml-12">
                      {/* Shadow Hexagon */}
                      <div 
                        className="absolute -left-3 top-1/2 -translate-y-1/2 w-[90px] h-[75px] bg-[#fc8806] opacity-80 transition-transform duration-300 group-hover:scale-105" 
                        style={{ clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 25% 100%, 0% 50%)' }} 
                      />
                      
                      {/* Main Purple Hexagon */}
                      <div 
                        className="relative z-20 flex items-center justify-center w-[90px] h-[65px] bg-[#fc8806] text-white font-black text-xl shadow-xl transition-transform duration-300 group-hover:scale-105" 
                        style={{ clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 25% 100%, 0% 50%)' }}
                      >
                        0{index + 1}
                      </div>
                      
                      {/* Text Pill */}
                      <div className="relative z-10 flex flex-col justify-center bg-white border-2 border-[#431C53] py-4 px-6 md:px-8 shadow-lg flex-1 min-h-[90px] rounded-r-full -ml-5 pl-10 md:pl-12 transition-all duration-300 group-hover:shadow-[0_10px_30px_rgba(67,28,83,0.15)] group-hover:border-[#fc8806]">
                        <div className="absolute inset-1.5 border border-[#431C53]/20 rounded-r-full border-l-0 pointer-events-none transition-colors duration-300 group-hover:border-[#fc8806]/50" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#fc8806] mb-1">Badge — {award.year}</span>
                        <span className="font-bold text-slate-800 text-sm md:text-base leading-tight pr-2">{award.title}</span>
                      </div>
                    </div>
                  ) : (
                    // LEFT FACING ITEM (02) - Pill on left, Number on right
                    <div className="flex items-center relative group w-full sm:w-[90%] md:w-[400px] mx-auto lg:mx-0 lg:-mr-12">
                      {/* Text Pill */}
                      <div className="relative z-10 flex flex-col justify-center text-right items-end bg-white border-2 border-[#431C53] py-4 px-6 md:px-8 shadow-lg flex-1 min-h-[90px] rounded-l-full -mr-5 pr-10 md:pr-12 transition-all duration-300 group-hover:shadow-[0_10px_30px_rgba(67,28,83,0.15)] group-hover:border-[#fc8806]">
                        <div className="absolute inset-1.5 border border-[#431C53]/20 rounded-l-full border-r-0 pointer-events-none transition-colors duration-300 group-hover:border-[#fc8806]/50" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#fc8806] mb-1">Badge — {award.year}</span>
                        <span className="font-bold text-slate-800 text-sm md:text-base leading-tight pl-2">{award.title}</span>
                      </div>
 
                      {/* Shadow Hexagon */}
                      <div 
                        className="absolute -right-3 top-1/2 -translate-y-1/2 w-[90px] h-[75px] bg-[#fc8806] opacity-80 transition-transform duration-300 group-hover:scale-105" 
                        style={{ clipPath: 'polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)' }} 
                      />
                      
                      {/* Main Purple Hexagon */}
                      <div 
                        className="relative z-20 flex items-center justify-center w-[90px] h-[65px] bg-gradient-to-l from-[#431C53] to-[#5E2B72] text-white font-black text-xl shadow-xl transition-transform duration-300 group-hover:scale-105" 
                        style={{ clipPath: 'polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)' }}
                      >
                        0{index + 1}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
