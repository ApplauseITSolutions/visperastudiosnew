import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import footerImg from '../../assets/footer.png';
import footerTabImg from '../../assets/footer_tab.png';
import footerMobileImg from '../../assets/footer_mobile.png';
import logoImg from '../../assets/icons/logo.png';

export default function Footer() {
  const [bgImage, setBgImage] = useState(footerImg);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setBgImage(footerMobileImg);
      } else if (width < 1024) {
        setBgImage(footerTabImg);
      } else {
        setBgImage(footerImg);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <footer 
      className="w-full text-white pt-16 md:pt-40 pb-12 font-sans relative overflow-hidden bg-cover bg-top bg-no-repeat"
      style={{ 
        backgroundImage: `url(${bgImage})`,
        backgroundSize: '100% 100%' 
      }}
    >
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 items-start mb-16 text-left">
          
          {/* Column 1: Logo & Copyright */}
          <div className="flex flex-col h-full justify-between space-y-6 lg:pb-0 pb-4 items-start text-left">
            
            {/* Logo */}
            <div className="flex items-center gap-3.5 justify-start">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center p-1 shadow-md">
                <img loading="lazy" src={logoImg} alt="Vispera Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-2xl font-black tracking-widest font-heading">VISPERA</span>
            </div>
 
            <div className="text-left">
              <p className="text-sm text-slate-400 font-medium leading-relaxed mb-1">
                &copy; 2026 Vispera Studios Pvt. Ltd.<br />
                All Rights Reserved
              </p>
              <p className="text-xs text-[#fc8806]/80 font-bold tracking-widest uppercase">
                Developed by Vispera
              </p>
            </div>
          </div>
 
          {/* Column 2: Address */}
          <div className="flex flex-col items-start text-left">
            <h4 className="text-base font-heading font-black mb-6 text-white tracking-widest text-left uppercase">Address</h4>
            <div className="text-sm text-slate-300 leading-relaxed font-medium text-left">
              <p>Art Construction Ro.Ho. 08, Veer Savarkar Nagar, Sinnar, Maharashtra, 422103</p>
            </div>
          </div>
 
          {/* Column 3: Contact */}
          <div className="flex flex-col items-start text-left">
            <h4 className="text-base font-heading font-black mb-6 text-white tracking-widest text-left uppercase">Contact</h4>
            <div className="flex flex-col space-y-4 text-sm text-slate-300 font-medium items-start text-left w-full">
              <div className="flex items-center gap-4 justify-start">
                <span className="w-24 text-left whitespace-nowrap">Main Office</span>
                <a href="tel:+919767346346" className="text-white hover:text-[#fc8806] transition-colors text-left">+91 9767346346</a>
              </div>
              <div className="flex items-center gap-4 justify-start">
                <span className="w-24 text-left whitespace-nowrap">Email:</span>
                <a href="mailto:contact@visperastudios.in" className="text-[#fc8806] hover:text-white transition-colors text-left">
                  contact@visperastudios.in
                </a>
              </div>
            </div>
          </div>
 
          {/* Column 4: Follow Us */}
          <div className="flex flex-col items-start text-left">
            <h4 className="text-base font-heading font-black mb-6 text-white tracking-widest text-left uppercase">Follow Us</h4>
            <div className="flex flex-wrap items-center gap-4 justify-start">
              
              {/* LinkedIn */}
              <a href="https://www.linkedin.com/company/vispera-studios" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-gradient-to-tr hover:from-[#431C53] hover:to-[#fc8806] hover:border-transparent hover:scale-110 hover:shadow-[0_0_15px_rgba(255,138,0,0.5)] transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>

            </div>
          </div>
        </div>

        {/* Bottom Line (matching reference image line segments) */}
        <div className="w-full flex justify-between gap-2 md:gap-4 opacity-20 mt-12">
          <div className="h-[2px] bg-gradient-to-r from-transparent to-white w-full rounded-full" />
          <div className="h-[2px] bg-white w-full rounded-full" />
          <div className="h-[2px] bg-white w-full rounded-full" />
          <div className="h-[2px] bg-gradient-to-l from-transparent to-white w-full rounded-full" />
        </div>

      </div>
    </footer>
  );
}
