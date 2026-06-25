import { motion } from 'framer-motion';

// Import all client logos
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

const ALL_CLIENTS = [
  clientTata, clientMinistry, clientGov, clientGiz, clientSafety,
  client1, client2, rowf1, rows1, rowl2, clientLogo1, rowf3,
  clientConcern, client4, client5, client6, client7,
  rows2, rows3, rowf5, rowl3, rowl4, rowl5
];

export default function ClientLogoGrid() {
  return (
    <div className="relative z-10 bg-white pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Custom Client Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {ALL_CLIENTS.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: (index % 5) * 0.1,
                type: "spring",
                stiffness: 150,
                damping: 12
              }}
              className="flex items-center justify-center bg-transparent rounded-2xl p-6 border-2 border-dashed border-[#431C53] hover:border-[#fc8806] hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
              style={{ minHeight: '120px' }}
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ 
                  duration: 3 + (index % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (index % 4) * 0.5
                }}
                className="flex items-center justify-center w-full h-full"
              >
                <img loading="lazy" src={logo}
                  alt={`Client Logo ${index + 1}`}
                  className="max-h-16 max-w-full object-contain hover:scale-110 transition-transform duration-300 drop-shadow-sm"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
