import { motion } from 'framer-motion';
import clientVideo from '../../assets/videos/client.mp4';

import client1 from '../../assets/clients/client1.png';
import client2 from '../../assets/clients/client2.png';
import client4 from '../../assets/clients/client4.png';
import client5 from '../../assets/clients/client5.png';
import client6 from '../../assets/clients/client6.png';
import client7 from '../../assets/clients/client7.png';
import clientLogo1 from '../../assets/clients/client_logo1.png';
import clientGiz from '../../assets/clients/client_giz.png';
import clientTata from '../../assets/clients/client_tata.jpeg';
import clientSafety from '../../assets/clients/client_safety.png';
import clientMinistry from '../../assets/clients/client_ministry.png';
import clientGov from '../../assets/clients/client_gov.png';
import clientConcern from '../../assets/clients/client_concern.png';
import rowf1 from '../../assets/clients/rowf1.png';
import rowf3 from '../../assets/clients/rowf3.png';
import rowf5 from '../../assets/clients/rowf5.png';
import rows1 from '../../assets/clients/rows1.png';
import rows2 from '../../assets/clients/rows2.png';
import rows3 from '../../assets/clients/rows3.png';
import rowl2 from '../../assets/clients/rowl2.png';
import rowl3 from '../../assets/clients/rowl3.png';
import rowl4 from '../../assets/clients/rowl4.png';
import rowl5 from '../../assets/clients/rowl5.png';

const ROW_1 = [
  clientTata, clientMinistry, clientGov, clientGiz, clientSafety,
  client1, client2, rowf1, rows1, rowl2, clientLogo1, rowf3,
];

const ROW_2 = [
  clientConcern, client4, client5, client6, client7,
  rows2, rows3, rowf5, rowl3, rowl4, rowl5, client2,
];

// CSS keyframe marquee — perfectly seamless infinite scroll
const marqueeStyle = {
  left: {
    animation: 'marquee-left 35s linear infinite',
  },
  right: {
    animation: 'marquee-right 38s linear infinite',
  },
};

function MarqueeRow({ logos, direction = 'left' }) {
  // Triplicate for absolute seamless loop
  const items = [...logos, ...logos, ...logos];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#431C53] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#431C53] to-transparent pointer-events-none" />

      <div
        className="flex items-center gap-6 w-max"
        style={marqueeStyle[direction]}
      >
        {items.map((logo, i) => (
          <div
            key={i}
            className="flex-shrink-0 flex items-center justify-center bg-white/90 backdrop-blur-sm border border-white/10 hover:border-[#fc8806]/40 rounded-2xl px-6 transition-all duration-300 group cursor-default shadow-[0_2px_12px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_28px_rgba(255,138,0,0.15)]"
            style={{ width: '200px', height: '100px' }}
          >
            <img loading="lazy" src={logo}
              alt={`Client ${i + 1}`}
              className="max-h-14 max-w-[160px] w-auto object-contain opacity-75 group-hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OurClients() {
  return (
    <section className="relative w-full pt-16 pb-24 bg-[#431C53] overflow-hidden">
      {/* CSS keyframe animations */}
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={clientVideo} type="video/mp4" />
        </video>
        {/* Purple overlay so text is readable and fits brand */}
        <div className="absolute inset-0 bg-[#431C53]/90" />
      </div>

      {/* Heading */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mb-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[18px] font-black uppercase tracking-[0.45em] text-[#fc8806] mb-4 block"
        >
          Our Clients
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[28px] sm:text-[36px] md:text-[48px] font-black font-heading text-white tracking-tight leading-none mb-4 relative inline-block"
        >
          Stories Built <span className="text-[#fc8806]">Together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-white/70 text-sm md:text-base max-w-xl mx-auto mt-4"
        >
          Partnering with government bodies, NGOs, corporates & institutions to create visual impact that lasts.
        </motion.p>
      </div>

      {/* Two continuous marquee rows */}
      <div className="relative z-10 flex flex-col gap-6 pb-4">
        <MarqueeRow logos={ROW_1} direction="left" />
        <MarqueeRow logos={ROW_2} direction="right" />
      </div>

      {/* Bottom Wave Divider (Purple to White) */}
      <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
