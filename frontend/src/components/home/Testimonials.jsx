import { motion } from 'framer-motion';

import img1 from '../../assets/testimonials/testi1.png'; 
import img2 from '../../assets/testimonials/testi2.png'; 

const testimonials = [
  {
    id: 1,
    quote: "We work closely with organizations to craft authentic visual stories that connect, inspire, and create meaningful impact. Their ability to capture real stories from the ground is exceptional. The final output was not just a film, but a powerful narrative that moved people.",
    author: "Rohit Deshmukh",
    title: "Program Director, TATA Trusts",
    shortName: "Rohit",
    image: img1
  },
  {
    id: 2,
    quote: "From concept to execution, the team was incredibly professional. They understood our vision and transformed it into compelling visual storytelling. The photography and films created by Vispera Studios helped us build a stronger emotional connection with our audience and stakeholders.",
    author: "Anjali Kulkarni",
    title: "Communication Head, Lokatmika Foundation",
    shortName: "Anjali",
    image: img2
  }
];

export default function Testimonials() {
  return (
    <section className="relative w-full pt-32 pb-32 bg-[#431C53] overflow-hidden font-sans text-white">
      {/* Top Wave Divider (#FAFAFC to Purple) */}
      <div className="absolute top-[-2px] left-0 w-full overflow-hidden leading-none pointer-events-none rotate-180 z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-[#FAFAFC]">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>

      {/* Background Wavy Lines & Creative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        
        {/* Massive elegant wavy lines spanning the background */}
        <svg className="absolute top-[10%] left-[-10%] w-[120%] h-auto stroke-[#fc8806] stroke-[2px] opacity-20 fill-none" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <path d="M0,150 C150,300 350,0 500,150 C650,300 850,0 1000,150" />
        </svg>

        <svg className="absolute top-[30%] left-[-10%] w-[120%] h-[800px] stroke-white stroke-[1.5px] opacity-10 fill-none" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <path d="M0,100 C300,-100 400,600 700,300 C900,100 1000,500 1200,400" />
        </svg>
        
        <svg className="absolute bottom-[10%] left-[-10%] w-[120%] h-[400px] stroke-[#fc8806] stroke-[2px] opacity-20 fill-none" viewBox="0 0 1000 200" preserveAspectRatio="none">
          <path d="M0,100 C200,300 400,-100 600,100 C800,300 1000,0 1200,100" />
        </svg>

        {/* Floating gradient orbs */}
        <div className="absolute top-[10%] -left-[10%] w-[500px] h-[500px] bg-[#fc8806]/20 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] right-[0%] w-[600px] h-[600px] bg-[#8E44AD]/30 rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[500px] h-[500px] bg-[#fc8806]/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16 relative">
          <span className="text-[18px] font-black uppercase tracking-[0.5em] text-[#fc8806] mb-4 block">
            TESTIMONIALS
          </span>
          <h2 className="text-[28px] sm:text-[36px] md:text-[48px] font-black font-heading tracking-tight mb-4">
            What Our <span className="text-[#fc8806]">Clients Say</span>
          </h2>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col gap-12 sm:gap-16 md:gap-20 lg:gap-24">
          {testimonials.map((testimonial, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <div key={testimonial.id} className={`flex flex-col md:flex-row items-center gap-8 sm:gap-12 lg:gap-24 ${isReversed ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Image side: Polaroid (like a balloon) */}
                <motion.div 
                  initial={{ opacity: 0, y: 50, rotate: isReversed ? 15 : -15 }}
                  whileInView={{ opacity: 1, y: 0, rotate: isReversed ? 6 : -6 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                  className="relative w-full max-w-[320px] mx-auto md:mx-0 flex-shrink-0 group"
                >
                  {/* The balloon string - hidden on small screens to prevent overflow */}
                  <svg className="hidden sm:block absolute -top-[100px] md:-top-[150px] left-[50%] w-2 h-[100px] md:h-[150px] overflow-visible pointer-events-none" viewBox="0 0 10 150">
                    <path d={isReversed ? "M-5,0 Q5,75 -5,150" : "M5,0 Q0,75 5,150"} fill="none" stroke="#fc8806" strokeWidth="2" strokeDasharray="4 4" className="opacity-60" />
                  </svg>

                  {/* The Polaroid Container */}
                  <div className={`bg-white p-4 pb-16 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105`}>
                    
                    <div className="relative overflow-hidden rounded shadow-inner aspect-square bg-slate-100">
                      <img loading="lazy" src={testimonial.image} 
                        alt={testimonial.author} 
                        className="w-full h-full object-cover object-top filter contrast-110"
                      />
                    </div>

                    {/* Handwritten style text on polaroid */}
                    <div className={`absolute bottom-4 ${isReversed ? 'left-6 rotate-[4deg]' : 'right-6 rotate-[-4deg]'} text-slate-800 font-serif italic text-2xl font-black opacity-80`}>
                      {testimonial.shortName}
                    </div>

                    {/* Tape piece */}
                    <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/40 backdrop-blur-sm border border-white/20 shadow-sm z-20 ${isReversed ? 'rotate-[-3deg]' : 'rotate-[3deg]'}`} />
                  </div>
                </motion.div>


                {/* Text side: Testimonial Text */}
                <motion.div 
                  initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex-1 relative"
                >
                  {/* Large decorative quote */}
                  <div className={`absolute -top-16 ${isReversed ? '-right-4' : '-left-10'} text-[#fc8806] opacity-20 text-[150px] font-serif leading-none select-none`}>
                    "
                  </div>

                  <p className={`relative z-10 text-base sm:text-lg md:text-2xl lg:text-3xl font-light leading-relaxed mb-8 sm:mb-10 text-white/90 ${isReversed ? 'text-right' : 'text-left'}`}>
                    {testimonial.quote.split(/(powerful narrative|visual storytelling)/).map((part, i) => (
                      ['powerful narrative', 'visual storytelling'].includes(part) 
                        ? <span key={i} className="font-bold text-[#fc8806]">{part}</span> 
                        : part
                    ))}
                  </p>

                  <div className={`flex items-center gap-4 ${isReversed ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
                    <div className="w-12 h-[2px] bg-[#fc8806]" />
                    <div>
                      <h4 className="text-xl font-bold tracking-wide">{testimonial.author}</h4>
                      <p className="text-sm font-bold uppercase tracking-widest text-[#fc8806]/80 mt-1">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </motion.div>

              </div>
            );
          })}
        </div>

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
