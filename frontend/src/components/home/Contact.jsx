import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <section className="relative w-full py-16 md:py-20 bg-white overflow-hidden font-sans">
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-[18px] font-black uppercase tracking-[0.5em] text-[#fc8806] mb-4 block">
            GET IN TOUCH
          </span>
          <h2 className="text-[28px] sm:text-[36px] md:text-[48px] font-black font-heading text-slate-900 tracking-tight">
            Contact <span className="text-[#fc8806]">Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-stretch">
          
          {/* Left Column: Creative Contact Information Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex flex-col h-full"
          >
            {/* Outer card with gradient border — stretches to full row height */}
            <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-[#fc8806] via-[#8E44AD] to-[#431C53] shadow-[0_20px_60px_rgba(67,28,83,0.18)] h-full">
              <div className="relative bg-[#431C53] rounded-3xl px-7 py-8 sm:px-10 sm:py-10 overflow-hidden h-full flex flex-col">

                {/* Decorative background glow blobs */}
                <div className="absolute -top-16 -right-16 w-56 h-56 bg-[#fc8806]/10 rounded-full blur-[60px] pointer-events-none" />
                <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-[#8E44AD]/10 rounded-full blur-[60px] pointer-events-none" />



                {/* Header tag */}
                <div className="flex items-center gap-2 mb-8">
                  <span className="w-2 h-2 rounded-full bg-[#fc8806] animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.35em] text-[#fc8806]">Reach Out To Us</span>
                </div>

                {/* Contact Items */}
                <div className="space-y-6">

                  {/* Phone */}
                  <motion.a
                    href="tel:+919767346346"
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="group flex items-center gap-5 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#fc8806]/30 transition-all duration-300 cursor-pointer"
                  >
                    {/* Icon with pulsing ring */}
                    <div className="relative flex-shrink-0">
                      <div className="absolute inset-0 rounded-full bg-[#fc8806]/20 animate-ping opacity-60 scale-125" />
                      <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#fc8806] to-[#e07000] flex items-center justify-center shadow-[0_0_20px_rgba(252,136,6,0.4)]">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#fc8806] mb-0.5">Quick Contact</p>
                      <p className="text-white/60 text-xs font-semibold mb-1">Main Office</p>
                      <span className="text-white font-black text-lg tracking-wide group-hover:text-[#fc8806] transition-colors duration-300 block">
                        +91 9767346346
                      </span>
                    </div>
                    {/* Arrow accent */}
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0">
                      <svg className="w-5 h-5 text-[#fc8806]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </motion.a>

                  {/* Decorative divider line */}
                  <div className="flex items-center gap-3 px-1">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#8E44AD]/60" />
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>

                  {/* Email */}
                  <motion.a
                    href="mailto:contact@visperastudios.in"
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="group flex items-center gap-5 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#8E44AD]/40 transition-all duration-300 cursor-pointer"
                  >
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8E44AD] to-[#431C53] flex items-center justify-center shadow-[0_0_20px_rgba(142,68,173,0.35)]">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#8E44AD] mb-0.5">Email</p>
                      <p className="text-white/60 text-xs font-semibold mb-1">Mail to</p>
                      <span className="text-white/90 font-bold text-sm group-hover:text-white transition-colors duration-300 block break-all">
                        contact@visperastudios.in
                      </span>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0">
                      <svg className="w-5 h-5 text-[#8E44AD]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </motion.a>

                  {/* Decorative divider line */}
                  <div className="flex items-center gap-3 px-1">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#fc8806]/60" />
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>

                  {/* Address */}
                  <motion.a
                    href="https://maps.google.com/?q=Art+Construction+Ro.Ho.+08,+Veer+Savarkar+Nagar,+Sinnar,+Maharashtra,+422103"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="group flex items-start gap-5 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#fc8806]/30 transition-all duration-300 cursor-pointer"
                  >
                    <div className="relative flex-shrink-0 mt-0.5">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#fc8806]/80 to-[#431C53] flex items-center justify-center shadow-[0_0_20px_rgba(67,28,83,0.4)]">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#fc8806] mb-0.5">Address</p>
                      <p className="text-white/60 text-xs font-semibold mb-1">Our Office</p>
                      <p className="text-white/85 font-medium text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                        Art Construction Ro.Ho. 08, Veer Savarkar Nagar, Sinnar,{' '}
                        <span className="text-white/60 group-hover:text-white/90 transition-colors duration-300">Maharashtra, 422103</span>
                      </p>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 self-center">
                      <svg className="w-5 h-5 text-[#fc8806]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </motion.a>

                </div>

                {/* Spacer to push brand strip to bottom */}
                <div className="flex-1" />

                {/* Bottom brand strip */}
                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Vispera Studios Pvt. Ltd.</span>
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#fc8806]" />
                    <span className="w-2 h-2 rounded-full bg-[#8E44AD]" />
                    <span className="w-2 h-2 rounded-full bg-[#431C53]" />
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Right Column: Envelope Animation Container */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative w-full max-w-lg mx-auto h-full min-h-[620px]"
          >
            
            {/* Envelope Back (Inside) */}
            <div className="absolute bottom-0 left-0 w-full h-[190px] md:h-[210px] bg-[#31143D] rounded-b-lg shadow-2xl z-0" />
 
            {/* Envelope Top Flap (Permanently Open & Behind Letter) */}
            <div
              style={{ transform: "rotateX(180deg)", transformOrigin: "top" }}
              className="absolute bottom-0 left-0 w-full h-[190px] md:h-[210px] bg-[#5E2B72] z-0 pointer-events-none"
            >
              {/* Fallback for clip-path if css prop doesn't work */}
              <div className="absolute inset-0 bg-[#5E2B72]" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 55%)' }} />
            </div>
 
            {/* Letter / Form (Stretched to match Left Card top and fit bottom inside envelope) */}
            <div 
              className="absolute top-4 bottom-[80px] sm:bottom-[90px] left-[5%] w-[90%] bg-[#FAFAFC] shadow-2xl rounded-xl z-10 p-5 sm:p-6 md:p-8 border border-gray-200 flex flex-col"
            >
              <h3 className="text-2xl font-black text-[#431C53] mb-4">Send us a message</h3>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 flex-1">
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`bg-white text-black border rounded px-3 py-1.5 text-sm focus:outline-none transition-colors ${
                      errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-[#fc8806] focus:ring-[#fc8806]'
                    }`} 
                    placeholder="Your Name" 
                  />
                  {errors.name && <span className="text-[10px] text-red-500 font-semibold mt-1">{errors.name}</span>}
                </div>
                
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">Email</label>
                  <input 
                    type="text" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`bg-white text-black border rounded px-3 py-1.5 text-sm focus:outline-none transition-colors ${
                      errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-[#fc8806] focus:ring-[#fc8806]'
                    }`} 
                    placeholder="Your Email" 
                  />
                  {errors.email && <span className="text-[10px] text-red-500 font-semibold mt-1">{errors.email}</span>}
                </div>
 
                <div className="flex flex-col flex-1">
                  <label className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    className={`bg-white text-black border rounded px-3 py-1.5 text-sm flex-1 resize-none focus:outline-none transition-colors ${
                      errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-[#fc8806] focus:ring-[#fc8806]'
                    }`} 
                    placeholder="Tell us about your project..."
                  />
                  {errors.message && <span className="text-[10px] text-red-500 font-semibold mt-1">{errors.message}</span>}
                </div>
 
                <div className="relative mt-2">
                  <AnimatePresence>
                    {isSubmitted && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute -top-12 left-0 right-0 bg-green-500 text-white font-bold text-center py-2 rounded text-xs shadow-md"
                      >
                        Message sent successfully!
                      </motion.div>
                    )}
                  </AnimatePresence>
 
                  <button 
                    type="submit" 
                    className="w-32 block mx-auto bg-[#fc8806] text-white font-bold py-2.5 rounded shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-sm uppercase tracking-wider cursor-pointer"
                  >
                    SEND
                  </button>
                </div>
              </form>
            </div>
 
            {/* Envelope Front Flaps */}
            <div className="absolute bottom-0 left-0 w-full h-[190px] md:h-[210px] pointer-events-none z-20">
              {/* Left Flap */}
              <div 
                className="absolute inset-0 bg-[#3A1848] rounded-bl-lg z-20 pointer-events-none"
                style={{ clipPath: 'polygon(0 0, 50% 55%, 0 100%)' }}
              />
              
              {/* Right Flap */}
              <div 
                className="absolute inset-0 bg-[#3A1848] rounded-br-lg z-20 pointer-events-none"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 50% 55%)' }}
              />
 
              {/* Bottom Flap */}
              <div 
                className="absolute inset-0 bg-[#4A1F5C] rounded-b-lg z-20 pointer-events-none drop-shadow-[0_-5px_15px_rgba(0,0,0,0.3)]"
                style={{ clipPath: 'polygon(0 100%, 50% 55%, 100% 100%)' }}
              />
            </div>
 
          </motion.div>

        </div>

      </div>
    </section>
  );
}
