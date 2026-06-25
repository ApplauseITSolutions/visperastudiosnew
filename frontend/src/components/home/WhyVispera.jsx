import { motion } from 'framer-motion';
import { Target, Compass, HeartHandshake } from 'lucide-react';

export default function WhyVispera() {
  const features = [
    {
      title: "We Understand Impact Before We Tell the Story",
      description: "Every organization has a story. The challenge is communicating it in a way that people understand, remember, and act upon. We immerse ourselves in your mission, understand your audience, and create communication that reflects the true essence of your work.",
      icon: Compass,
    },
    {
      title: "Where Strategy Meets Storytelling",
      description: "Great content is not just visually appealing—it serves a purpose. Our approach combines strategic thinking, audience insights, and creative execution to ensure every piece of communication contributes to your goals.",
      icon: Target,
    },
    {
      title: "Authentic Narratives, Real Connections",
      description: "We believe the most powerful stories are rooted in authenticity. Whether it's a beneficiary's journey, a community transformation, or an organizational milestone, we focus on creating content that builds trust and meaningful engagement.",
      icon: HeartHandshake,
    }
  ];

  return (
    <section className="relative w-full pt-32 pb-32 bg-gradient-to-br from-[#431C53] to-[#2D1338] overflow-hidden text-white">
      {/* Top Wave Divider (White to Purple) */}
      <div className="absolute top-[-2px] left-0 w-full overflow-hidden leading-none pointer-events-none rotate-180 z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-white">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>
      
      {/* Decorative background gradients (very subtle matching theme) */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#fc8806]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Header Block styled exactly like the reference structure */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[24px] sm:text-[32px] md:text-[40px] font-black text-[#fc8806] mb-3 uppercase tracking-wider font-heading drop-shadow-md"
          >
            Why Vispera Studios?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-base sm:text-lg md:text-2xl font-bold text-white max-w-3xl leading-snug"
          >
            Why Choose Vispera Studios As Your Storytelling and Creative Partner?
          </motion.p>
          
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-[3px] bg-[#fc8806] mt-6 rounded-full"
          />
        </div>

        {/* Features Card Grid - Left Aligned content exactly like the screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="group flex flex-col items-start text-left p-8 bg-white border border-white/5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] transition-all duration-300 h-full"
              >
                {/* Purple Icon at Top Left */}
                <div className="p-3.5 rounded-2xl text-[#431C53] bg-[#431C53]/5 group-hover:bg-[#431C53] group-hover:text-white transition-all duration-300 mb-6">
                  <Icon className="w-7 h-7 stroke-[1.8]" />
                </div>

                {/* Bold Heading */}
                <h3 className="text-xl font-extrabold text-slate-950 tracking-tight leading-snug mb-4 group-hover:text-[#431C53] transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description Paragraph */}
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Bottom Wave Divider (Purple to #FAFAFC) */}
      <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="block w-full h-[50px] fill-[#FAFAFC]">
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
