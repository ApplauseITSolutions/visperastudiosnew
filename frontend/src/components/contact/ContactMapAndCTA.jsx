import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ContactMapAndCTA() {
  return (
    <>
      <section className="w-full bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-[18px] font-black uppercase tracking-[0.3em] text-[#fc8806] mb-3 block">
              Find Us
            </span>
            <h2 className="text-[28px] sm:text-[36px] md:text-[48px] font-black font-heading text-black tracking-tight leading-none mb-6 relative inline-block">
              Our <span className="text-[#fc8806]">Location</span>
            </h2>
            <p className="text-black/60 max-w-2xl mx-auto text-base font-medium font-sans mt-4">
              Based in Sinnar, Maharashtra — we work with clients across India and beyond.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative p-[4px] rounded-[2rem] bg-gradient-to-br from-[#431C53] via-[#8E44AD] to-[#fc8806] shadow-[0_20px_60px_rgba(67,28,83,0.3)] hover:shadow-[0_30px_70px_rgba(67,28,83,0.4)] transition-all duration-500"
          >
            <div className="relative rounded-[1.8rem] overflow-hidden bg-white w-full h-[420px]">
              <iframe
                title="Vispera Studios Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747.89!2d73.9998!3d19.8556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd96a7b0!2sSinnar%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-90 hover:opacity-100 transition-opacity duration-500 filter grayscale hover:grayscale-0"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="w-full py-16 bg-white relative overflow-hidden border-t border-black/5">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle,#000 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-[#fc8806]/10 rounded-full blur-[80px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center"
        >
          <p className="text-xs font-black uppercase tracking-[0.5em] text-[#fc8806] mb-4">Ready To Start?</p>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 font-heading tracking-tight mb-6 leading-tight">
            Every Great Story Starts With{' '}
            <span className="text-[#fc8806]">Hello</span>
          </h2>
          <p className="text-slate-500 text-base mb-8 leading-relaxed">
            Whether it's a documentary, brand film, or digital campaign — we're just one message away.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:contact@visperastudios.in"
              className="px-8 py-4 bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-sm font-black uppercase tracking-widest rounded-full shadow-[0_8px_20px_rgba(67,28,83,0.3)] hover:shadow-[0_12px_30px_rgba(67,28,83,0.5)] transition-all">
              Start A Conversation
            </a>
            <Link to="/our-work"
              className="px-8 py-4 border border-slate-200 text-slate-800 text-sm font-black uppercase tracking-widest rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all">
              View Our Work
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
