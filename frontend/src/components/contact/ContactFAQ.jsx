import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'What types of projects does Vispera Studios handle?',
    a: 'We specialize in visual storytelling — including documentaries, corporate films, brand campaigns, photography, social media content, and website development. Whether you\'re a startup or a government body, we tailor our work to your vision.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Timelines vary by scope. A brand film typically takes 2–4 weeks from concept to delivery. Larger documentary or government projects can span 1–3 months. We always discuss timelines upfront and stick to them.',
  },
  {
    q: 'Do you work with clients outside Maharashtra?',
    a: 'Absolutely! We\'ve worked with clients across India and internationally. For remote projects, we handle everything digitally — from kickoff calls to final delivery.',
  },
  {
    q: 'What is your pricing structure?',
    a: 'Every project is unique, so we provide custom quotes based on scope, deliverables, and timelines. Reach out with your brief and we\'ll send a detailed proposal within 24 hours.',
  },
  {
    q: 'Can I see examples of your past work before hiring?',
    a: 'Yes! Browse our "Our Work" section on the website or get in touch for a curated showreel tailored to your industry.',
  },
];

export default function ContactFAQ() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section className="relative w-full py-20 bg-white overflow-hidden border-t border-black/5">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#431C53]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#fc8806]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[18px] font-black uppercase tracking-[0.3em] text-[#fc8806] mb-3 block">
            Quick Answers
          </span>
          <h2 className="text-[28px] sm:text-[36px] md:text-[48px] font-black font-heading text-black tracking-tight leading-none mb-6 relative inline-block">
            Frequently Asked <span className="text-[#fc8806]">Questions</span>
          </h2>
          <p className="text-black/60 max-w-2xl mx-auto text-base font-medium font-sans mt-4">
            Can't find what you're looking for? Reach out to us directly and we'll respond within 24 hours.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className={`relative rounded-2xl overflow-hidden border transition-all duration-300 ${
                openFaq === i
                  ? 'border-[#fc8806]/40 bg-white shadow-lg'
                  : 'border-black/5 bg-white hover:border-black/10 hover:shadow-md'
              }`}
            >
              <div className={`absolute left-0 top-0 bottom-0 w-[4px] transition-all duration-300 ${
                openFaq === i ? 'bg-gradient-to-b from-[#fc8806] to-[#8E44AD]' : 'bg-transparent'
              }`} />

              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center gap-4 px-6 py-5 text-left"
              >
                <span className={`flex-shrink-0 w-10 h-10 rounded-full text-sm font-black flex items-center justify-center transition-all duration-300 ${
                  openFaq === i
                    ? 'bg-gradient-to-br from-[#fc8806] to-[#e07000] text-white shadow-[0_0_15px_rgba(252,136,6,0.3)]'
                    : 'bg-[#431C53]/5 text-[#431C53]'
                }`}>
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className={`flex-1 font-bold text-base md:text-lg pr-4 transition-colors duration-300 ${
                  openFaq === i ? 'text-[#431C53]' : 'text-slate-800'
                }`}>
                  {faq.q}
                </span>

                <motion.div
                  animate={{ rotate: openFaq === i ? 135 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openFaq === i ? 'bg-[#fc8806]/10 text-[#fc8806]' : 'bg-black/5 text-black/40'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="pl-[5.5rem] pr-6 pb-6 pt-2">
                      <div className="h-px bg-black/5 mb-4" />
                      <p className="text-slate-600 text-base leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
