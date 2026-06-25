import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Briefcase, Quote } from 'lucide-react';
import kishan from '../../assets/aboutus/kishan.png';
import akshay from '../../assets/aboutus/akshay.png';
import priyanka from '../../assets/aboutus/priyanka.png';
import noman from '../../assets/aboutus/noman.png';
import pandhari from '../../assets/aboutus/pandhari.png';

const teamMembers = [
  {
    name: 'Akshay Chandorkar',
    role: 'Managing Director',
    img: akshay,
    color: '#431C53',
    accentColor: '#6B2D7F',
    offset: 'mt-0 lg:mt-0',
    tagline: 'Co-Founder & Visionary',
    bio: `Akshay Chandorkar is one of the co-founders of The Vispera Studios and a multitalented individual with a variety of interests in the field of print media, web development, audio-visual production, color management, and editing.\n\nHe holds an engineering degree in Printing Technology and Graphics Communication, and a Master's degree in Color Science from Rochester, New York. With his expertise in these fields, he can provide a wide range of services, from writing and printing annual reports to designing websites.\n\nAkshay is also known for his quirky interests such as chess, astronomy, and theater, which he brings to his work, adding a unique perspective to every project. He is a great listener, and is always ready to bring the best ideas to the table for your next project.`,
    skills: ['Print Media', 'Color Science', 'Web Development', 'AV Production', 'Editing'],
  },
  {
    name: 'Kishan Chandore',
    role: 'Creative Director',
    img: kishan,
    color: '#fc8806',
    accentColor: '#e07800',
    offset: 'mt-0 lg:mt-16',
    tagline: 'Visual Storyteller',
    bio: `With over six years of experience in documentary filmmaking, photography, and journalism, Kishan Chandore is a dedicated professional passionate about visual storytelling. As a Digital Content Creator and Communication Specialist, his skills span content creation, social media management, and video production.\n\nKishan has conceptualized and produced impactful short films, documentaries, and educational videos for various projects, adeptly conducting photo documentation to capture key moments and tell compelling visual stories.\n\nAdditionally, he has collaborated with project managers and coordinators to create informative newsletters, case studies, and project completion reports. Driven by a passion for social development and sustainable initiatives, Kishan is eager to contribute his expertise to organizations committed to making a positive impact.`,
    skills: ['Documentary Filmmaking', 'Photography', 'Journalism', 'Social Media', 'Video Production'],
  },
  {
    name: 'Priyanka Kadam',
    role: 'Content Writer',
    img: priyanka,
    color: '#431C53',
    accentColor: '#6B2D7F',
    offset: 'mt-0 lg:mt-0',
    tagline: 'Narrative Architect',
    bio: `Priyanka is the backbone of The Vispera Studios when it comes to content creation. Her exceptional skills in content writing, report writing, and everything in between have made her an invaluable asset to our team.\n\nPriyanka holds a Bachelor's degree from the College of Engineering, Pune, an MBA in Rural Management from Anand, and an impressive degree in Public Policy from Germany. Her diverse educational background and passion for continuous learning enables her to craft compelling narratives and insightful reports that resonate with our audience and clients alike.`,
    skills: ['Content Writing', 'Report Writing', 'Public Policy', 'Rural Management', 'Storytelling'],
  },
  {
    name: 'Noman Syed',
    role: 'Digital Marketing Expert',
    img: noman,
    color: '#fc8806',
    accentColor: '#e07800',
    offset: 'mt-0 lg:mt-16',
    tagline: 'Growth & Strategy Lead',
    bio: `Meet Noman, our Digital Marketing Expert. A highly motivated and dedicated professional with over six years of combined experience in digital marketing and video production, Noman excels in PPC campaigns, social media management, content creation, Google Analytics, Google Ads, and Meta Ads.\n\nHe has a proven ability to drive traffic, generate leads, and manage cross-functional collaborations. Noman's expertise spans video production, direction, storytelling, digital marketing, and digital advertising.\n\nProficient in the latest digital marketing trends and tools, he is committed to continuous learning and delivering quality content.`,
    skills: ['PPC Campaigns', 'Google Ads', 'Meta Ads', 'Social Media', 'Video Production'],
  },
  {
    name: 'Pandhari Kadam',
    role: 'Sr. Motion Graphic Artist',
    img: pandhari,
    color: '#341A59',
    accentColor: '#5B2A8A',
    offset: 'mt-0 lg:mt-0',
    tagline: '16+ Years of Creative Mastery',
    bio: `Meet Pandhari Kadam, a seasoned graphic designer with over 16 years of experience. He excels in creating visually compelling designs using various software and tools.\n\nThroughout his career, Pandhari has contributed to multiple organizations, enhancing their visual communication through print and digital media, branding, and advertising.\n\nAs a key member of The Vispera Studios, he brings his extensive industry knowledge and creative flair to every project, ensuring exceptional design quality.`,
    skills: ['Motion Graphics', 'Branding', 'Print Media', 'Digital Advertising', 'Visual Design'],
  },
];

// ─── Popup Modal ──────────────────────────────────────────────────────────────
function TeamMemberModal({ member, onClose }) {
  if (!member) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      >
        {/* Blurred backdrop */}
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(10,5,20,0.80)', backdropFilter: 'blur(14px)' }}
        />

        {/* Modal Card — scrollable on mobile if tall */}
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.88, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 22, stiffness: 300 }}
          className="relative z-10 w-full max-h-[90vh] overflow-y-auto hide-scrollbar rounded-[24px] shadow-[0_40px_100px_rgba(0,0,0,0.65)]"
          style={{
            background: '#0F0820',
            maxWidth: 'min(780px, calc(100vw - 24px))',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top coloured strip */}
          <div
            className="h-[5px] w-full rounded-t-[24px]"
            style={{ background: `linear-gradient(90deg, ${member.color}, ${member.accentColor})` }}
          />

          {/* Body — horizontal on sm+, stacked on mobile */}
          <div className="flex flex-col sm:flex-row">

            {/* ── Left: photo column ─────────────────────────────────────── */}
            <div
              className="sm:w-[220px] md:w-[240px] flex-shrink-0 relative overflow-hidden rounded-bl-[24px]"
              style={{ background: member.color, minHeight: '220px' }}
            >
              <img loading="lazy" src={member.img}
                alt={member.name}
                className="absolute inset-0 w-full h-full object-cover object-top opacity-90 mix-blend-luminosity"
              />
              {/* Bottom gradient */}
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(to top, ${member.color}ee 0%, transparent 55%)` }}
              />
              {/* Tagline badge */}
              <div className="absolute bottom-4 left-0 right-0 px-4">
                <span
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', backdropFilter: 'blur(6px)' }}
                >
                  <Quote size={9} />
                  {member.tagline}
                </span>
              </div>
            </div>

            {/* ── Right: info column (auto height, no scroll) ─────────── */}
            <div className="flex-1 px-6 py-7 sm:px-7 sm:py-8 flex flex-col gap-5">

              {/* Header */}
              <div>
                <p
                  className="text-[11px] font-bold tracking-[0.2em] uppercase mb-1.5 flex items-center gap-1.5"
                  style={{ color: member.color }}
                >
                  <Briefcase size={11} />
                  {member.role}
                </p>
                <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">{member.name}</h2>
                <div className="w-10 h-[3px] mt-3 rounded-full" style={{ background: member.color }} />
              </div>

              {/* Bio — wraps naturally, no scroll */}
              <div className="flex flex-col gap-3">
                {member.bio.split('\n\n').map((para, i) => (
                  <p key={i} className="text-[14px] sm:text-[15px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.72)' }}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Skills */}
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase mb-2.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  Expertise
                </p>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] sm:text-xs font-semibold px-3 py-1.5 rounded-full"
                      style={{
                        background: `${member.color}22`,
                        color: member.color === '#fc8806' ? '#fca62b' : '#c084fc',
                        border: `1px solid ${member.color}44`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            style={{ background: 'rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.75)' }}
            aria-label="Close"
          >
            <X size={15} />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <>
      <section className="relative w-full py-20 lg:py-32 bg-white overflow-hidden">
        {/* Abstract Background Blobs */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-[#fc8806]/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#8E44AD]/10 rounded-full blur-[100px]" />

        {/* Decorative dots */}
        <div className="absolute top-32 left-[30%] w-2 h-2 rounded-full border border-[#fc8806]/40" />
        <div className="absolute bottom-40 left-[20%] w-3 h-3 rounded-full border border-[#431C53]/20" />
        <div className="absolute top-20 right-[20%] w-4 h-4 rounded-full border border-[#8E44AD]/30" />
        <div className="absolute bottom-20 right-[40%] w-2 h-2 rounded-full bg-[#fc8806]/20" />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 flex flex-col lg:flex-row items-center lg:items-center gap-16 lg:gap-8">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/3 text-left pt-0"
          >
            <h2 className="text-5xl lg:text-6xl font-black text-zinc-900 font-heading mb-6 tracking-tight">
              Our Team
            </h2>
            <div className="w-16 h-1 bg-[#fc8806] mb-8" />
            <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
              Our creative collective is simply a dynamic group of passionate individuals from the print media, audio-visual production, and digital marketing industry. Our team has been the studio's standard driving force, blending storytelling, photography, design, and strategic thinking to create highly artistic outcomes.
            </p>
            <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-8">
              With diverse backgrounds ranging from journalism and color science to public policy and advanced motion graphics, we bring a unique perspective to every project, ensuring every narrative we craft inspires and engages.
            </p>
            {/* Click hint */}
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#431C53] bg-[#431C53]/8 px-4 py-2.5 rounded-full border border-[#431C53]/20">
              <span className="w-2 h-2 rounded-full bg-[#fc8806] animate-pulse" />
              Click any card to learn more
            </div>
          </motion.div>

          {/* Right Content — Team Cards */}
          <div className="lg:w-2/3 w-full">
            <div className="flex overflow-x-auto lg:overflow-visible pb-12 lg:pb-0 gap-6 snap-x hide-scrollbar px-4 lg:px-0 lg:flex-wrap lg:justify-center">
              {teamMembers.map((member, idx) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '100px' }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className={`flex-none w-[260px] lg:w-[240px] xl:w-[260px] snap-center ${member.offset} group relative cursor-pointer`}
                  onClick={() => setSelectedMember(member)}
                >
                  {/* Card */}
                  <div className="w-full h-[380px] rounded-[30px] overflow-hidden flex flex-col items-center justify-start transition-transform duration-500 group-hover:-translate-y-4 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative bg-[#2A1647]">
                    {/* Photo */}
                    <div className="absolute inset-0 w-full h-full">
                      <img loading="lazy" src={member.img}
                        alt={member.name}
                        className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                      />
                    </div>

                    {/* "View profile" pill on hover */}
                    <div className="absolute top-4 left-0 right-0 flex justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <span
                        className="text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full"
                        style={{
                          background: 'rgba(255,255,255,0.18)',
                          color: '#fff',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid rgba(255,255,255,0.25)',
                        }}
                      >
                        View Profile
                      </span>
                    </div>

                    {/* Bottom info block */}
                    <div
                      className="absolute bottom-0 left-0 w-full h-[140px] z-10 flex flex-col justify-end p-6 text-right transition-all duration-500 group-hover:h-[150px]"
                      style={{
                        backgroundColor: member.color,
                        clipPath: 'polygon(0 40px, 100% 0, 100% 100%, 0 100%)',
                      }}
                    >
                      <h3 className="text-white font-bold text-lg leading-tight mb-1 drop-shadow-md">{member.name}</h3>
                      <p className="text-white/80 text-xs font-bold tracking-widest uppercase drop-shadow-md">{member.role}</p>
                      <div className="w-8 h-0.5 bg-white/40 ml-auto mt-3 group-hover:w-16 transition-all duration-300" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
      </section>

      {/* Modal */}
      {selectedMember && (
        <TeamMemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      )}
    </>
  );
}
