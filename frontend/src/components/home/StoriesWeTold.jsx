import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projectsData } from '../../data/projects';

export default function StoriesWeTold() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLandscape, setIsLandscape] = useState(true);

  const categories = ["All", "Documentaries", "Corporate Films", "Brand Films"];

  // Filter projects based on active tab
  const filteredProjects = activeCategory === "All" 
    ? projectsData 
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section className="relative w-full pt-16 pb-20 bg-white overflow-hidden border-t border-black/5">
      
      {/* Infinite Rotating Film Reel SVGs in the Background Margins */}
      <div className="absolute top-10 left-[-60px] w-48 h-48 opacity-[0.05] pointer-events-none animate-spin" style={{ animationDuration: '25s' }}>
        <svg viewBox="0 0 100 100" fill="none" stroke="#431C53" strokeWidth="2.5">
          <circle cx="50" cy="50" r="45" strokeDasharray="6 6" />
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="10" fill="#431C53" />
          {/* Reel Spokes */}
          <line x1="50" y1="5" x2="50" y2="95" />
          <line x1="5" y1="50" x2="95" y2="50" />
          <line x1="18" y1="18" x2="82" y2="82" />
          <line x1="18" y1="82" x2="82" y2="18" />
        </svg>
      </div>

      <div className="absolute bottom-10 right-[-60px] w-56 h-56 opacity-[0.05] pointer-events-none animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }}>
        <svg viewBox="0 0 100 100" fill="none" stroke="#431C53" strokeWidth="2.5">
          <circle cx="50" cy="50" r="45" strokeDasharray="6 6" />
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="10" fill="#431C53" />
          {/* Reel Spokes */}
          <line x1="50" y1="5" x2="50" y2="95" />
          <line x1="5" y1="50" x2="95" y2="50" />
          <line x1="18" y1="18" x2="82" y2="82" />
          <line x1="18" y1="82" x2="82" y2="18" />
        </svg>
      </div>

      {/* Creative Background Film Strip Line (Moving Purple) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.08] overflow-hidden">
        <svg viewBox="0 0 1440 600" className="w-full h-full min-w-[1200px]" fill="none">
          <path 
            d="M -100,150 C 350,50 450,450 850,300 C 1150,180 1200,480 1550,400" 
            stroke="#431C53" 
            strokeWidth="36" 
            strokeDasharray="8 20" 
            className="animate-flow-dash" 
          />
        </svg>
      </div>

      {/* Decorative ambient elements */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#431C53]/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-[#fc8806]/3 rounded-full blur-[80px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title block with scroll reveal style */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[18px] font-black uppercase tracking-[0.3em] text-[#fc8806] mb-3 block">
            Visual Portfolio
          </span>
          <h2 className="text-[28px] sm:text-[36px] md:text-[48px] font-black font-heading text-black tracking-tight leading-none mb-6 relative inline-block">
            Stories We've <span className="text-[#fc8806]">Told</span>
          </h2>
          <p className="text-black/60 max-w-2xl mx-auto text-base font-medium font-sans mt-4">
            A curated showcase of our documentaries, corporate films, and brand stories. Tap any project to explore details and watch.
          </p>
        </motion.div>

        {/* Tab filters with horizontal scrollbar-free slider on mobile */}
        <div className="flex overflow-x-auto sm:flex-wrap justify-start sm:justify-center items-center gap-3 md:gap-4 mb-16 pb-4 sm:pb-0 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-2 sm:px-0">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all duration-300 border-2 cursor-pointer ${
                activeCategory === category
                  ? "bg-[#fc8806] text-white border-[#fc8806] shadow-[0_0_15px_rgba(252,136,6,0.5)]"
                  : "bg-transparent text-black/60 border-black/10 hover:border-black/30 hover:text-black hover:bg-black/5"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                onClick={() => setSelectedProject(project)}
                className={`group relative h-[340px] md:h-[400px] rounded-none rounded-tl-[60px] rounded-br-[30px] overflow-hidden border-2 border-dashed border-[#431C53]/30 hover:border-[#431C53] cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 bg-[#431C53] ${
                  index % 2 === 1 ? 'sm:translate-y-6' : ''
                }`}
              >
                {/* Background Image with Scale & Slight Rotation on Hover */}
                <img loading="lazy" src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-contain group-hover:scale-108 group-hover:rotate-1 opacity-90 group-hover:opacity-80 transition-all duration-700 ease-out"
                />

                {/* Styled Camera Lens Icon on top right (Spins on Hover) */}
                <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 opacity-80 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-500">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#fc8806]" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                  </svg>
                </div>

                {/* Bottom Overlay bar with high contrast details */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent p-6 pt-16 flex flex-col justify-end">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#fc8806] mb-1">
                    {project.badge}
                  </span>
                  <h3 className="text-white text-lg md:text-xl font-black font-heading mt-1 leading-tight group-hover:text-[#fc8806] transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>

                {/* Premium Glassmorphic Play Badge on Hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#431C53]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300"
                  >
                    <svg className="w-8 h-8 text-[#fc8806] fill-current ml-1" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* See More Work Button */}
        <div className="flex justify-center mt-4 sm:mt-8">
          <Link to="/our-work">
            <motion.div 
              onClick={() => window.scrollTo(0, 0)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest text-[#fc8806] border-2 border-[#fc8806]/30 hover:border-[#fc8806] hover:bg-[#fc8806]/10 transition-all duration-300 shadow-md cursor-pointer"
            >
              See More Work
            </motion.div>
          </Link>
        </div>

      </div>

      {/* Details Popup Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative my-auto w-full bg-[#0A0A0F]/95 backdrop-blur-xl border-2 border-dashed border-[#431C53]/45 rounded-none rounded-tl-[40px] sm:rounded-tl-[60px] rounded-br-[20px] sm:rounded-br-[30px] overflow-hidden text-white flex flex-col shadow-[0_30px_70px_rgba(67,28,83,0.3)] transition-all duration-300 ${
                isLandscape ? 'lg:flex-row max-w-5xl' : 'max-w-md md:max-w-lg'
              }`}
            >
              {/* Internal Glowing Ambient Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#431C53]/15 rounded-full blur-[80px] pointer-events-none z-0" />
 
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-30 p-2 text-white/50 hover:text-white bg-black/40 hover:bg-black/60 rounded-full border border-white/10 hover:border-white/20 transition-all cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
 
              {/* Left/Top Column: Image with Play Button */}
              <div className={`relative bg-black flex items-center justify-center overflow-hidden w-full transition-all duration-300 z-10 ${
                isLandscape ? 'lg:w-[45%] h-[200px] sm:h-[340px] lg:h-auto lg:min-h-[450px]' : 'h-[220px] md:h-[400px]'
              }`}>
                <img loading="lazy" src={selectedProject.image} 
                  alt={selectedProject.title} 
                  onLoad={(e) => {
                    const { naturalWidth, naturalHeight } = e.target;
                    setIsLandscape(naturalWidth > naturalHeight);
                  }}
                  className="w-full h-full object-contain opacity-90"
                />
                
                {/* Play Button Overlay (opening link) */}
                <a 
                  href={selectedProject.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/40 transition-colors group/play"
                >
                  <motion.div 
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 rounded-full bg-[#fc8806] text-white flex items-center justify-center shadow-lg group-hover/play:bg-[#431C53] transition-colors border border-white/20"
                  >
                    <svg className="w-8 h-8 fill-current ml-1" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </motion.div>
                </a>
 
                {/* Category badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#431C53]/80 backdrop-blur-md border border-[#431C53]/30 text-[#fc8806] text-[10px] font-black uppercase tracking-wider rounded-full">
                  {selectedProject.badge}
                </div>
              </div>
 
              {/* Right/Bottom Column: Content Details */}
              <div className={`w-full p-8 md:p-10 flex flex-col justify-between transition-all duration-300 relative z-10 ${
                isLandscape ? 'lg:w-[55%]' : ''
              }`}>
                {/* Creative Film Roll Watermark in Content Backdrop */}
                <div className="absolute bottom-6 right-6 opacity-[0.03] pointer-events-none select-none">
                  <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="2.18" />
                    <line x1="7" y1="2" x2="7" y2="22" />
                    <line x1="17" y1="2" x2="17" y2="22" />
                    <circle cx="4.5" cy="4.5" r="1" fill="currentColor" />
                    <circle cx="4.5" cy="9.5" r="1" fill="currentColor" />
                    <circle cx="4.5" cy="14.5" r="1" fill="currentColor" />
                    <circle cx="4.5" cy="19.5" r="1" fill="currentColor" />
                    <circle cx="19.5" cy="4.5" r="1" fill="currentColor" />
                    <circle cx="19.5" cy="9.5" r="1" fill="currentColor" />
                    <circle cx="19.5" cy="14.5" r="1" fill="currentColor" />
                    <circle cx="19.5" cy="19.5" r="1" fill="currentColor" />
                  </svg>
                </div>

                <div>
                  <h3 className="text-2xl md:text-3xl font-black font-heading leading-tight mb-6 pr-6 text-[#fc8806]">
                    {selectedProject.title}
                  </h3>

                  {/* Meta Details with Creative SVG Icons */}
                  <div className="space-y-4 mb-6 border-b border-white/10 pb-6">
                    {selectedProject.client && (
                      <div className="flex items-start gap-3 text-sm">
                        <svg className="w-5 h-5 text-[#fc8806] mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <div>
                          <strong className="text-[#fc8806] uppercase tracking-wide text-[10px] block mb-0.5">Client</strong>
                          <span className="text-white/80 font-medium">{selectedProject.client}</span>
                        </div>
                      </div>
                    )}
                    {selectedProject.location && (
                      <div className="flex items-start gap-3 text-sm">
                        <svg className="w-5 h-5 text-[#fc8806] mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <circle cx="12" cy="11" r="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div>
                          <strong className="text-[#fc8806] uppercase tracking-wide text-[10px] block mb-0.5">Location</strong>
                          <span className="text-white/80 font-medium">{selectedProject.location}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Overview */}
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#fc8806] mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                    <div>
                      <strong className="text-[#fc8806] uppercase tracking-wide text-[10px] block mb-1.5">Project Overview</strong>
                      <p className="text-white/70 text-sm leading-relaxed font-sans">
                        {selectedProject.overview}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA Watch Video Button */}
                <div className="mt-8 pt-6 border-t border-white/10 z-10 flex justify-center lg:justify-start">
                  <motion.a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(67, 28, 83, 0.6)" }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-xs font-black uppercase tracking-widest rounded-full transition-all border border-white/10"
                  >
                    Watch Video
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
