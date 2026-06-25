import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const FlightPath = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-end justify-center pb-20">
      {/* Container for the flight path spanning the screen width */}
      <div className="relative w-full h-[300px] max-w-[1400px] opacity-70">
        
        {/* The dashed SVG path */}
        <svg 
          viewBox="0 0 1400 300" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full absolute"
        >
          <motion.path
            d="M -100 250 C 200 250, 300 50, 700 150 C 1100 250, 1200 50, 1500 50"
            stroke="url(#paint0_linear)"
            strokeWidth="2"
            strokeDasharray="10 10"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <defs>
            <linearGradient id="paint0_linear" x1="0" y1="150" x2="1400" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#431C53" stopOpacity="0" />
              <stop offset="0.5" stopColor="#431C53" stopOpacity="0.8" />
              <stop offset="1" stopColor="#431C53" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Paper Plane 1 */}
        <motion.div
          className="absolute text-[#431C53]"
          initial={{ left: "-5%", top: "250px", rotate: -15 }}
          animate={{ 
            left: "105%", 
            top: ["250px", "50px", "150px", "50px"],
            rotate: [-15, -45, -5, -25]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </motion.div>

        {/* Paper Plane 2 (delayed, smaller) */}
        <motion.div
          className="absolute text-[#fc8806] opacity-60"
          initial={{ left: "-5%", top: "250px", rotate: -15 }}
          animate={{ 
            left: "105%", 
            top: ["250px", "50px", "150px", "50px"],
            rotate: [-15, -45, -5, -25]
          }}
          transition={{ duration: 20, delay: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </motion.div>

      </div>
    </div>
  );
};

export default FlightPath;
