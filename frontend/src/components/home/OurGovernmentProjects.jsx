import { useState } from 'react';
import { motion } from 'framer-motion';
import logo1 from '../../assets/clients/clientlogo1.png';
import logo2 from '../../assets/clients/clientlogo2.png';
import logo3 from '../../assets/clients/clientlogo3.png';

const govtClients = [
  { 
    id: 1, 
    name: "Ministry of Agriculture", 
    desc: "Empowering farmers and driving nationwide agricultural growth.",
    logo: logo1, 
    bgColor: "bg-gradient-to-br from-[#F8F4FA] via-white to-[#FFFDF5]",
    accentColor: "#431C53",
    secondaryColor: "#fc8806",
    shadowColor: "rgba(67, 28, 83, 0.15)"
  },
  { 
    id: 2, 
    name: "National Horticulture Board", 
    desc: "Promoting integrated development of high-tech horticulture.",
    logo: logo2, 
    bgColor: "bg-gradient-to-br from-[#F8F4FA] via-white to-[#FFFDF5]",
    accentColor: "#431C53",
    secondaryColor: "#fc8806",
    shadowColor: "rgba(67, 28, 83, 0.15)"
  },
  { 
    id: 3, 
    name: "Government of Maharashtra", 
    desc: "Transformative public sector communications and development initiatives.",
    logo: logo3, 
    bgColor: "bg-gradient-to-br from-[#F8F4FA] via-white to-[#FFFDF5]",
    accentColor: "#431C53",
    secondaryColor: "#fc8806",
    shadowColor: "rgba(67, 28, 83, 0.15)"
  },
];

const CameraSilhouette = ({ color, secondaryColor, hovered }) => (
  <motion.div
    style={{ transformStyle: "preserve-3d", transform: "translateZ(40px)" }}
    animate={{
      y: hovered ? -10 : 0,
      rotate: hovered ? -5 : 0,
      scale: hovered ? 1.05 : 1,
    }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="absolute -top-10 left-10 z-20 select-none pointer-events-none"
  >
    <svg viewBox="0 0 120 80" className="w-24 h-16 drop-shadow-[0_8px_16px_rgba(67,28,83,0.25)]" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top pentaprism / flash */}
      <path d="M 42,20 L 50,12 L 70,12 L 78,20 Z" fill={color} />
      {/* Shutter button */}
      <rect x="22" y="15" width="12" height="6" rx="2" fill={secondaryColor} />
      {/* Camera Body */}
      <rect x="8" y="20" width="104" height="54" rx="14" fill={color} />
      {/* Lens outer rim (Yellow contrast) */}
      <circle cx="60" cy="47" r="22" fill={secondaryColor} />
      {/* Lens body */}
      <circle cx="60" cy="47" r="17" fill={color} />
      {/* Lens reflection highlight */}
      <circle cx="54" cy="41" r="5" fill="white" opacity="0.4" />
      {/* Small details */}
      <circle cx="92" cy="32" r="4" fill={secondaryColor} />
    </svg>
  </motion.div>
);

const TiltCard = ({ client, index }) => {
  const [hovered, setHovered] = useState(false);
 
  return (
    <div className="w-full min-h-[340px] sm:h-[390px] lg:h-[450px] relative pt-4">
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        // Starts high above and drops down with fade-in
        initial={{ y: -250, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ 
          type: "spring",
          stiffness: 35,
          damping: 15,
          delay: index * 0.5,
        }}
        className="w-full min-h-[300px] sm:h-[370px] lg:h-[430px]"
      >
        <motion.div
          animate={{
            y: hovered ? -20 : 0,
            rotate: hovered ? -3 : 0,
            scale: hovered ? 1.06 : 1,
            boxShadow: hovered 
              ? `0 35px 70px ${client.shadowColor}` 
              : "0 10px 30px rgba(0,0,0,0.02)",
            borderColor: hovered ? client.secondaryColor : "rgba(0, 0, 0, 0.75)",
          }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className={`w-full h-full ${client.bgColor} border-2 border-dashed rounded-none rounded-tl-[60px] rounded-br-[30px] p-8 md:p-10 flex flex-col justify-between relative`}
        >
          
          {/* Camera silhouette die-cut top header tab */}
          <CameraSilhouette color={client.accentColor} secondaryColor={client.secondaryColor} hovered={hovered} />
 
          {/* Content Top */}
          <div style={{ transform: "translateZ(30px)" }} className="relative z-10 pt-8">
            <span className="text-[10px] font-black uppercase tracking-[0.25em]" style={{ color: client.secondaryColor }}>
              0{index + 1} / IMPACT RECORD
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-black font-heading mt-4 leading-tight">
              {client.name}
            </h3>
            <p className="text-black/60 text-sm font-medium leading-relaxed mt-4">
              {client.desc}
            </p>
          </div>
 
          {/* Logo and details bottom */}
          <div 
            style={{ transform: "translateZ(50px)" }}
            className="relative z-10 flex items-center justify-between border-t border-black/5 pt-6 mt-4"
          >
            <div className="max-w-[100px] max-h-[35px] flex items-center justify-center">
              <img loading="lazy" src={client.logo} 
                alt={client.name}
                className="max-w-full max-h-full object-contain filter opacity-70 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
            <span 
              className="text-xs font-black uppercase tracking-wider transition-colors duration-300"
              style={{ color: hovered ? client.secondaryColor : "rgba(0,0,0,0.3)" }}
            >
              Details ?
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default function OurGovernmentProjects() {
  return (
    <section className="relative w-full pt-32 pb-16 bg-[#431C53] overflow-hidden">
      {/* Top Wave Divider (#FAFAFC to Purple) */}
      <div className="absolute top-[-2px] left-0 w-full overflow-hidden leading-none pointer-events-none rotate-180 z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-[#FAFAFC]">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>
      {/* Creative hand-drawn organic looping lines in the background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <svg 
          viewBox="0 0 1440 800" 
          className="absolute top-0 left-0 w-full h-full min-w-[1200px]" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main looping thick line (White moving dashes) */}
          <motion.path
            d="M -100,250 C 250,150 150,600 600,450 C 1050,300 950,750 1350,550 C 1500,470 1550,580 1700,500"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="15 15"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.18 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="animate-flow-dash"
          />

          {/* Secondary looping thin line (White moving dashes) */}
          <motion.path
            d="M -50,300 C 350,50 200,650 700,500 C 1200,350 1000,800 1500,600"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="10 10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.12 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="animate-flow-dash-reverse"
          />

          {/* Subtle accent loops gently floating */}
          <motion.path
            d="M 150,550 C 220,580 250,520 200,480 C 150,440 100,500 180,540"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.22 }}
            viewport={{ once: true }}
            animate={{ 
              y: [0, -6, 0],
              x: [0, 4, 0],
              rotate: [0, 3, 0]
            }}
            transition={{
              opacity: { duration: 1.5, delay: 0.8 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
          />

          <motion.path
            d="M 1100,200 C 1170,230 1200,170 1150,130 C 1100,90 1050,150 1130,190"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.22 }}
            viewport={{ once: true }}
            animate={{ 
              y: [0, 8, 0],
              x: [0, -4, 0],
              rotate: [0, -5, 0]
            }}
            transition={{
              opacity: { duration: 1.5, delay: 1.2 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" }
            }}
          />
        </svg>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[18px] font-black uppercase tracking-[0.3em] text-[#fc8806] mb-3"
          >
            TRUSTED PARTNERS
          </motion.p>
          <h2 className="text-[28px] sm:text-[36px] md:text-[48px] font-black text-white tracking-tight font-heading">
            Our Government <span className="text-[#fc8806]">Projects</span>
          </h2>
          <div className="w-12 h-1 bg-[#fc8806] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-md mx-auto lg:max-w-none">
          {govtClients.map((client, index) => (
            <TiltCard key={client.id} client={client} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
