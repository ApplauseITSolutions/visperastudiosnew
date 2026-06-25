import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ourWorkSections } from '../data/ourWorkSections';
import OurWorkHero from '../components/projects/OurWorkHero';
import SEO from '../components/common/SEO';

export default function OurWork() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLandscape, setIsLandscape] = useState(true);
  const [expandedSections, setExpandedSections] = useState({});
  const [currentPages, setCurrentPages] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSection = (id) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
    // Reset page to 0 when toggling See More
    setCurrentPages(prev => ({ ...prev, [id]: 0 }));
  };

  const handlePrevPage = (id) => {
    setCurrentPages(prev => ({ ...prev, [id]: Math.max((prev[id] || 0) - 1, 0) }));
  };

  const handleNextPage = (id, maxPages) => {
    setCurrentPages(prev => ({ ...prev, [id]: Math.min((prev[id] || 0) + 1, maxPages - 1) }));
  };

  return (
    <div className="w-full bg-[#FAFAFC] font-sans overflow-hidden text-slate-900">
      <SEO 
        title="Portfolio | Documentary, Corporate & Brand Films" 
        description="Explore our extensive portfolio of high-end corporate films, compelling documentaries, commercials, and authentic brand stories."
        url="https://visperastudios.in/our-work"
      />
      <OurWorkHero />
      
      <div className="w-full pb-24 relative min-h-[150vh] pt-12 md:pt-20">
        
        {/* Infinite Rotating Film Reel SVGs in the Background Margins */}
        <div className="absolute top-[5%] left-[-60px] w-56 h-56 opacity-[0.04] pointer-events-none animate-spin" style={{ animationDuration: '25s' }}>
          <svg viewBox="0 0 100 100" fill="none" stroke="#431C53" strokeWidth="2.5">
            <circle cx="50" cy="50" r="45" strokeDasharray="6 6" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="10" fill="#431C53" />
            <line x1="50" y1="5" x2="50" y2="95" />
            <line x1="5" y1="50" x2="95" y2="50" />
            <line x1="18" y1="18" x2="82" y2="82" />
            <line x1="18" y1="82" x2="82" y2="18" />
          </svg>
        </div>

        <div className="absolute top-[45%] right-[-60px] w-64 h-64 opacity-[0.04] pointer-events-none animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }}>
          <svg viewBox="0 0 100 100" fill="none" stroke="#431C53" strokeWidth="2.5">
            <circle cx="50" cy="50" r="45" strokeDasharray="6 6" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="10" fill="#431C53" />
            <line x1="50" y1="5" x2="50" y2="95" />
            <line x1="5" y1="50" x2="95" y2="50" />
            <line x1="18" y1="18" x2="82" y2="82" />
            <line x1="18" y1="82" x2="82" y2="18" />
          </svg>
        </div>

        <div className="absolute bottom-[10%] left-[-40px] w-48 h-48 opacity-[0.04] pointer-events-none animate-spin" style={{ animationDuration: '28s' }}>
          <svg viewBox="0 0 100 100" fill="none" stroke="#431C53" strokeWidth="2.5">
            <circle cx="50" cy="50" r="45" strokeDasharray="6 6" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="10" fill="#431C53" />
            <line x1="50" y1="5" x2="50" y2="95" />
            <line x1="5" y1="50" x2="95" y2="50" />
            <line x1="18" y1="18" x2="82" y2="82" />
            <line x1="18" y1="82" x2="82" y2="18" />
          </svg>
        </div>

        {/* Creative Background Film Strip Line (Moving Purple) */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.06] overflow-hidden">
          <svg viewBox="0 0 1440 600" className="w-full h-[600px] min-w-[1200px] absolute top-0" fill="none">
            <path d="M -100,150 C 350,50 450,450 850,300 C 1150,180 1200,480 1550,400" stroke="#431C53" strokeWidth="36" strokeDasharray="8 20" className="animate-flow-dash" />
          </svg>
          <svg viewBox="0 0 1440 600" className="w-full h-[600px] min-w-[1200px] absolute top-[40%]" fill="none" style={{ transform: 'scaleX(-1)' }}>
            <path d="M -100,250 C 350,150 450,550 850,400 C 1150,280 1200,580 1550,500" stroke="#fc8806" strokeWidth="36" strokeDasharray="8 20" className="animate-flow-dash" />
          </svg>
        </div>

        {/* Decorative ambient elements */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#431C53]/5 rounded-full blur-[100px] pointer-events-none -z-10" />
        <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-[#fc8806]/3 rounded-full blur-[80px] pointer-events-none -z-10" />
        <div className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] bg-[#431C53]/4 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Sections Iteration */}
        {ourWorkSections.map((section, secIdx) => {
          const blankCards = Array.from({ length: 8 }).map((_, idx) => ({
            id: `blank-${section.id}-${idx}`,
            isBlank: true,
            title: "Project Coming Soon",
            badge: "UPCOMING"
          }));
          
          const allItems = section.items.concat((isMobile || expandedSections[section.id]) ? blankCards : []);
          const itemsPerPage = 4;
          const maxPages = Math.ceil(allItems.length / itemsPerPage);
          const currentPage = currentPages[section.id] || 0;
          
          const visibleItems = isMobile 
            ? allItems.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage) 
            : allItems;

          return (
          <motion.div 
            key={section.id} 
            className="mb-16 lg:mb-8"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Section Header */}
            <div className="flex items-baseline gap-4 mb-10 border-b border-[#431C53]/10 pb-4 relative">
              <span className="text-6xl md:text-7xl font-black text-[#fc8806]/15 font-heading">
                {section.id}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-[#431C53] font-heading tracking-tight relative z-10 -ml-8">
                {section.title}
              </h2>
            </div>

            {/* Section Grid */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {visibleItems.map((project, index) => (
                  project.isBlank ? (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 40, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className="group relative cursor-pointer overflow-hidden bg-[#431C53] rounded-none rounded-tl-[40px] rounded-br-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-dashed border-[#431C53]/30 hover:border-[#431C53] h-[260px] md:h-[280px]"
                    >
                      {/* Placeholder Background (No Image) */}
                      <div className="w-full h-full bg-[#1A0B22] flex items-center justify-center group-hover:scale-108 group-hover:rotate-1 transition-all duration-700 ease-out">
                        <svg viewBox="0 0 24 24" className="w-12 h-12 text-white/5" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>

                      {/* Styled Camera Lens Icon on top right */}
                      <div className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 opacity-80 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-500">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#fc8806]" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <circle cx="12" cy="12" r="10" />
                          <circle cx="12" cy="12" r="4" />
                          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                        </svg>
                      </div>

                      {/* Bottom Overlay bar */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent p-4 pt-12 flex flex-col justify-end z-10">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#fc8806] mb-1">
                          UPCOMING
                        </span>
                        <h3 className="text-white text-sm font-black font-heading leading-tight group-hover:text-[#fc8806] transition-colors duration-300 line-clamp-2">
                          Project Coming Soon
                        </h3>
                      </div>

                      {/* Hover play overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#431C53]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center z-10">
                        <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                          <svg className="w-6 h-6 text-[#fc8806] fill-current ml-1" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 40, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      whileHover={{ y: -6 }}
                      onClick={() => {
                        if (section.id === "04" || section.id === "05" || project.isExternal) {
                          window.open(project.link, "_blank");
                        } else {
                          setSelectedProject(project);
                        }
                      }}
                      className="group relative cursor-pointer overflow-hidden bg-[#431C53] rounded-none rounded-tl-[40px] rounded-br-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-dashed border-[#431C53]/30 hover:border-[#431C53] h-[260px] md:h-[280px]"
                    >
                      {/* Background Image */}
                      <img loading="lazy" src={project.image}
                        alt={project.title}
                        className="w-full h-full object-contain group-hover:scale-108 group-hover:rotate-1 opacity-90 group-hover:opacity-80 transition-all duration-700 ease-out"
                      />

                      {/* Styled Camera Lens Icon on top right */}
                      <div className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 opacity-80 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-500">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#fc8806]" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <circle cx="12" cy="12" r="10" />
                          <circle cx="12" cy="12" r="4" />
                          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                        </svg>
                      </div>

                      {/* Bottom Overlay bar */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent p-4 pt-12 flex flex-col justify-end z-10">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#fc8806] mb-1">
                          {project.badge}
                        </span>
                        <h3 className="text-white text-sm font-black font-heading leading-tight group-hover:text-[#fc8806] transition-colors duration-300 line-clamp-2">
                          {project.title}
                        </h3>
                      </div>

                      {/* Hover play overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#431C53]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center z-10">
                        {section.id === "05" || project.isExternal ? (
                          <div className="px-6 py-2.5 rounded-full bg-[#fc8806] text-white text-xs font-black uppercase tracking-wider shadow-2xl group-hover:scale-105 transition-transform duration-300 border border-white/20">
                            {project.linkText || "VIEW WEBSITE"}
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                            <svg className="w-6 h-6 text-[#fc8806] fill-current ml-1" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Mobile Pagination Controls */}
            {isMobile && maxPages > 1 && (
              <div className="flex justify-between items-center mt-8 mb-6 px-2">
                <button 
                  onClick={() => handlePrevPage(section.id)}
                  disabled={currentPage === 0}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentPage === 0 
                      ? 'bg-[#431C53]/5 text-[#431C53]/30 cursor-not-allowed' 
                      : 'bg-[#431C53]/10 text-[#431C53] hover:bg-[#fc8806] hover:text-white shadow-sm cursor-pointer'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <span className="text-slate-500 font-bold text-sm tracking-wide">
                  Page {currentPage + 1} of {maxPages}
                </span>
                <button 
                  onClick={() => handleNextPage(section.id, maxPages)}
                  disabled={currentPage === maxPages - 1}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentPage === maxPages - 1 
                      ? 'bg-[#431C53]/5 text-[#431C53]/30 cursor-not-allowed' 
                      : 'bg-[#431C53] text-white hover:bg-[#fc8806] hover:text-white shadow-md cursor-pointer'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            )}

            {/* See More Button */}
            <div className="hidden lg:flex justify-center mt-8 mb-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSection(section.id)}
                className="px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest text-[#fc8806] border-2 border-[#fc8806]/30 hover:border-[#fc8806] hover:bg-[#fc8806]/10 transition-all duration-300 shadow-md cursor-pointer"
              >
                {expandedSections[section.id] ? "Show Less" : "See More"}
              </motion.button>
            </div>
          </motion.div>
          );
        })}

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-h-[90vh] bg-[#0A0A0F]/96 backdrop-blur-xl border-2 border-dashed border-[#431C53]/45 rounded-none rounded-tl-[60px] rounded-br-[30px] overflow-y-auto text-white shadow-[0_30px_80px_rgba(67,28,83,0.4)] flex flex-col ${
                isLandscape ? 'md:flex-row max-w-5xl' : 'max-w-lg'
              }`}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 w-10 h-10 bg-black/20 hover:bg-[#fc8806] text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-sm cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {selectedProject.gallery ? (
                /* Sub-Gallery Layout */
                <div className="p-8 md:p-12 w-full">
                  <h3 className="text-3xl md:text-4xl font-black font-heading text-center text-white mb-10">
                    {selectedProject.title}
                  </h3>
                  
                  <div className="flex flex-wrap justify-center gap-6">
                    {selectedProject.gallery.map((item, idx) => (
                      <motion.a
                        key={idx}
                        href={item.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -5 }}
                        className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-lg block w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] max-w-[320px] flex-shrink-0 cursor-pointer"
                      >
                        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                          <img loading="lazy" src={item.image} 
                            alt={item.title}
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-300"
                          />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                             <div className="w-12 h-12 rounded-full bg-[#fc8806] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                               <svg className="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                             </div>
                          </div>
                          {/* Video Badge */}
                          <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm border border-white/20 text-white text-[8px] font-bold uppercase tracking-wider rounded">
                            Video
                          </div>
                        </div>
                        <div className="p-4 bg-gradient-to-b from-white/5 to-transparent flex flex-col justify-between h-full min-h-[120px]">
                          <h4 className="text-white text-sm font-bold leading-snug line-clamp-3 group-hover:text-[#fc8806] transition-colors">
                            {item.title}
                          </h4>
                          <div className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#fc8806] bg-[#fc8806]/10 px-3 py-1.5 rounded-full border border-[#fc8806]/20 group-hover:bg-[#fc8806] group-hover:text-white transition-colors self-start">
                            Watch Video
                          </div>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>
              ) : (
                /* Standard Left/Right Layout */
                <>
                  {/* Left - Image */}
                  <div className={`relative bg-black flex items-center justify-center overflow-hidden w-full z-10 ${
                    isLandscape ? 'md:w-[45%] min-h-[260px] md:min-h-[460px]' : 'h-[280px]'
                  }`}>
                    <img loading="lazy" src={selectedProject.image}
                      alt={selectedProject.title}
                      onLoad={(e) => {
                        const { naturalWidth, naturalHeight } = e.target;
                        setIsLandscape(naturalWidth > naturalHeight);
                      }}
                      className="w-full h-full object-contain opacity-90"
                    />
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
                    <div className="absolute top-4 left-4 px-3 py-1 bg-[#431C53]/80 backdrop-blur-md border border-[#431C53]/30 text-[#fc8806] text-[10px] font-black uppercase tracking-wider rounded-full">
                      {selectedProject.badge}
                    </div>
                  </div>

                  {/* Right - Content */}
                  <div className={`relative w-full p-8 md:p-10 flex flex-col justify-between z-10 ${isLandscape ? 'md:w-[55%]' : ''}`}>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-black font-heading leading-tight mb-6 pr-8 text-[#fc8806]">
                        {selectedProject.title}
                      </h3>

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
                              <circle cx="12" cy="11" r="3" />
                            </svg>
                            <div>
                              <strong className="text-[#fc8806] uppercase tracking-wide text-[10px] block mb-0.5">Location</strong>
                              <span className="text-white/80 font-medium">{selectedProject.location}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {selectedProject.overview && (
                        <div className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-[#fc8806] mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
                          </svg>
                          <div>
                            <strong className="text-[#fc8806] uppercase tracking-wide text-[10px] block mb-1.5">Project Overview</strong>
                            <p className="text-white/70 text-xs leading-relaxed line-clamp-5">{selectedProject.overview}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 pt-5 border-t border-white/10">
                      <motion.a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(67,28,83,0.6)' }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-xs font-black uppercase tracking-widest rounded-full transition-all border border-white/10"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        Watch Video
                      </motion.a>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </div>
  );
}
