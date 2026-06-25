import { motion } from 'framer-motion';

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '80+',  label: 'Happy Clients'       },
  { value: '6+',   label: 'Years of Excellence' },
  { value: '12+',  label: 'Awards Won'          },
];

export default function ContactStats() {
  return (
    <section className="w-full bg-white py-10 border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <p className="text-3xl md:text-4xl font-black text-[#431C53]">{s.value}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
