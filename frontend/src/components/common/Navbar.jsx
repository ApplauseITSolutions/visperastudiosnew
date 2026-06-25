import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logoImg from '../../assets/icons/logo.png';
import ProjectInquiryModal from './ProjectInquiryModal';

const NavLink = ({ to, children, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  
  return (
    <Link 
      to={to} 
      onClick={onClick}
      className="relative group text-[15px] font-semibold text-black/80 hover:text-black transition-colors px-1 py-1"
    >
      {children}
      <span 
        className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-[#431C53] transition-all duration-300 ease-out ${
          isActive ? 'w-full' : 'w-0 group-hover:w-full'
        }`}
      />
    </Link>
  );
};

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.div 
      initial={{ y: -100, x: "-50%", opacity: 0 }}
      animate={{ y: 0, x: "-50%", opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-1/2 z-50 w-full max-w-[1200px] px-4"
    >
      <nav className="relative flex items-center justify-between bg-white/70 backdrop-blur-2xl px-6 py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50">
        
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="group flex items-center">
            <img loading="lazy" src={logoImg} 
              alt="Logo" 
              className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/our-work">Our Work</NavLink>
          <NavLink to="/clients">Clients</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <motion.button 
            onClick={() => setIsModalOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-[15px] font-bold px-7 py-3 rounded-full shadow-[0_4px_20px_rgba(67,28,83,0.4)] hover:shadow-[0_6px_25px_rgba(67,28,83,0.6)] transition-all"
          >
            Start Your Project
          </motion.button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="lg:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-black hover:text-[#431C53] transition-colors focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-4 right-4 mt-4 bg-white/95 backdrop-blur-3xl rounded-3xl p-6 shadow-2xl border border-white/50 lg:hidden overflow-hidden"
          >
            <div className="flex flex-col space-y-6 items-center">
              <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</NavLink>
              <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)}>About Us</NavLink>
              <NavLink to="/services" onClick={() => setIsMobileMenuOpen(false)}>Services</NavLink>
              <NavLink to="/our-work" onClick={() => setIsMobileMenuOpen(false)}>Our Work</NavLink>
              <NavLink to="/clients" onClick={() => setIsMobileMenuOpen(false)}>Clients</NavLink>
              <NavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</NavLink>
              
              <button 
                onClick={() => { setIsMobileMenuOpen(false); setIsModalOpen(true); }}
                className="w-full bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-[15px] font-bold px-7 py-3 rounded-full shadow-lg"
              >
                Start Your Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Project Inquiry Modal */}
      <ProjectInquiryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </motion.div>
  );
};

export default Navbar;
