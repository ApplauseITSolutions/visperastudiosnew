import { motion } from 'framer-motion';

const milestones = [
  { year: '2018', title: 'Foundation & Creative Vision', color: '#fc8806' },
  { year: '2019', title: 'Documentary & Development Sector Projects', color: '#8E44AD' },
  { year: '2020', title: 'Award-Winning Awareness Films', color: '#fc8806' },
  { year: '2021', title: 'Expansion into Branding & Photography', color: '#8E44AD' },
  { year: '2022', title: 'Website Development & Digital Solutions', color: '#fc8806' },
  { year: '2023', title: 'Large-Scale NGO & Government Collaborations', color: '#8E44AD' },
  { year: '2024', title: 'Multi-State Impact Storytelling Projects', color: '#fc8806' },
  { year: '2025–Present', title: 'Building Stories That Inspire Change Across India', color: '#8E44AD' },
];

export default function JourneyTimeline() {
  return (
    <section className="py-12 md:py-16 bg-white relative overflow-hidden">
      
      {/* ── Background Elements ── */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#fc8806]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-[#8E44AD]/10 rounded-full blur-[150px]" />
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '50px 50px' }} 
        />
      </div>

      <div className="max-w-[1200px] w-[92%] mx-auto relative z-10">
        
        {/* ── Heading ── */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-block"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#fc8806]" />
              <span className="text-xs md:text-sm font-black uppercase tracking-[0.5em] text-[#fc8806]">
                OUR HISTORIC ROADMAP
              </span>
              <span className="h-px w-8 bg-[#fc8806]" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black font-heading tracking-tight text-zinc-900 drop-shadow-sm">
              The Journey of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fc8806] to-[#f39c12]">Vispera</span>
            </h2>
          </motion.div>
        </div>

        {/* ── Timeline ── */}
        <div className="relative max-w-5xl mx-auto pl-6 md:pl-0">
          
          {/* Glowing Center Line */}
          <div className="absolute top-0 bottom-0 left-[2px] md:left-1/2 w-[4px] bg-zinc-100 transform md:-translate-x-1/2 rounded-full" />
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute top-0 left-[2px] md:left-1/2 w-[4px] bg-gradient-to-b from-[#fc8806] via-[#8E44AD] to-[#fc8806] transform md:-translate-x-1/2 rounded-full shadow-[0_0_10px_rgba(252,136,6,0.3)]" 
          />

          {milestones.map((m, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div 
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, type: "spring", bounce: 0.4 }}
                key={m.year} 
                className={`relative flex flex-col md:flex-row items-center justify-between group ${idx === milestones.length - 1 ? 'mb-0' : 'mb-6 md:mb-8'}`}
              >
                {/* Glowing Node */}
                <div 
                  className="absolute left-[-32px] md:left-1/2 top-6 md:top-1/2 w-6 h-6 rounded-full bg-white border-[4px] transform md:-translate-x-1/2 md:-translate-y-1/2 z-20 transition-all duration-500 group-hover:scale-150 group-hover:bg-zinc-50" 
                  style={{ borderColor: m.color, boxShadow: `0 0 15px ${m.color}60` }}
                />
                
                {isLeft ? (
                  <>
                    <div className="w-full md:w-[45%] text-left md:text-right pt-2 md:pt-0">
                      <TimelineCard m={m} isLeft={isLeft} />
                    </div>
                    <div className="w-[10%] hidden md:block" />
                    <div className="w-[45%] hidden md:block" />
                  </>
                ) : (
                  <>
                    <div className="w-[45%] hidden md:block" />
                    <div className="w-[10%] hidden md:block" />
                    <div className="w-full md:w-[45%] text-left pt-2 md:pt-0">
                      <TimelineCard m={m} isLeft={isLeft} />
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

function TimelineCard({ m, isLeft }) {
  return (
    <div className={`relative bg-white border border-zinc-100 p-5 md:p-6 rounded-3xl overflow-hidden group-hover:-translate-y-2 transition-all duration-500 shadow-xl shadow-zinc-200/50 hover:shadow-2xl hover:shadow-zinc-300/60 ${isLeft ? 'md:pr-10' : 'md:pl-10'}`}>
      
      {/* Massive Background Watermark */}
      <div className={`absolute ${isLeft ? '-left-6 md:auto md:-right-6' : '-right-6'} -bottom-8 text-[80px] font-black text-zinc-900/[0.03] select-none group-hover:scale-110 transition-transform duration-700 font-heading pointer-events-none`}>
        {m.year.split('–')[0]}
      </div>
      
      {/* Glow effect inside card */}
      <div 
        className="absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-10 pointer-events-none group-hover:scale-150 transition-transform duration-700" 
        style={{ backgroundColor: m.color }}
      />
      
      <span 
        className="text-xs font-black tracking-widest uppercase drop-shadow-sm mb-2 block relative z-10" 
        style={{ color: m.color }}
      >
        {m.year}
      </span>
      <h3 className="text-lg md:text-xl font-bold text-zinc-900 leading-snug relative z-10 font-heading">
        {m.title}
      </h3>
      
      {/* Decorative dots */}
      <div className={`mt-6 flex gap-2 relative z-10 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
        <span className="w-8 h-1 rounded-full opacity-40" style={{ backgroundColor: m.color }} />
        <span className="w-2 h-1 rounded-full opacity-40" style={{ backgroundColor: m.color }} />
      </div>
    </div>
  );
}
