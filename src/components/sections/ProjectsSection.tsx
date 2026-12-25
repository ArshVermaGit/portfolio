import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { startLenis, stopLenis } from '../../utils/lenis';
import ImageWithFallback from '../common/ImageWithFallback';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ArrowUpRight, Code, Layers, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: "SimplyPDF",
    repo: "SimplyPDF",
    logo: "/projects/simplypdf-logo.png",
    screenshot: "/projects/simplypdf-dashboard.png",
    video: "https://youtu.be/SdoFA6ISg1A?si=PHtdfhaNgcFCAmQ5",
    about: "The Ultimate, Privacy-Focused PDF Swiss-Army Knife. SimplyPDF provides a seamless and secure environment to manipulate, edit, and organize your PDF files completely locally without sacrificing user experience.",
    features: [
      "100% Privacy Focused & Local Processing",
      "Merge, Split, and Compress PDFs instantly",
      "Intuitive Drag-and-Drop Interface",
      "Lightning-fast document generation"
    ],
    tech: ["nextjs", "typescript", "tailwind", "vercel"]
  },
  {
    title: "RAW.AI",
    repo: "RAW.AI",
    logo: "/projects/rawai-logo.png",
    screenshot: "/projects/rawai-dashboard.png",
    about: "Bypass AI detection with human-grade rewriting. RAW.AI leverages an advanced proprietary 'Ultra Logic' engine to transform your AI-generated content into authentic, undetectable, and engaging text.",
    features: [
      "Advanced Humanization with 99.9% bypass rate",
      "Integrated AI Detector (GPTZero, Turnitin)",
      "Standard, Academic, & Creative Writing Modes",
      "Real-time readability and authenticity analysis"
    ],
    tech: ["react", "nodejs", "tailwind", "supabase"]
  },
  {
    title: "REELSPOT",
    repo: "REELSPOT",
    logo: "/projects/reelspot-logo.png",
    screenshot: "/projects/reelspot-dashboard.png",
    about: "The Ultimate Social Media Experience. Redefined. Reelspot isn't just a downloader; it's a statement on software aesthetics designed for creators who value precision, privacy, and performance.",
    features: [
      "Native-speed downloads from Instagram, YouTube, TikTok",
      "Privacy Zero: No tracking, no cookies, invisible browsing",
      "Obsidian UX with hand-crafted 60fps micro-animations",
      "Developer-first scalable screaming core architecture"
    ],
    tech: ["nextjs", "typescript", "tailwind", "vite"]
  }
];

type Project = (typeof projects)[number];

interface RepoMeta {
  stargazers_count?: number;
  description?: string;
  html_url?: string;
  homepage?: string;
  license?: {
    name: string;
    spdx_id?: string;
  } | null;
}

function ProjectModal({ project, onClose, onPrev, onNext, hasPrev, hasNext }: { project: Project, onClose: () => void, onPrev: () => void, onNext: () => void, hasPrev: boolean, hasNext: boolean }) {
  const [data, setData] = useState<RepoMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [isImageOpen, setIsImageOpen] = useState(false);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'; stopLenis();
    return () => {
      document.body.style.overflow = 'auto'; startLenis();
    };
  }, []);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await fetch(`https://api.github.com/repos/ArshVermaGit/${project.repo}`);
        if (res.ok) {
           const repoData = await res.json();
           setData(repoData);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [project]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#111111]/80 backdrop-blur-md p-4 md:p-10 overscroll-none"
    >
      <motion.div
        key={project.repo} // Animate on change
        initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} transition={{ type: "spring", bounce: 0.35, duration: 0.6 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl h-full max-h-[90vh] bg-white rounded-[2rem] overflow-hidden flex flex-col shadow-2xl relative"
      >
        {/* Navigation Buttons (Outside Modal Box) */}
        {hasPrev && (
          <div className="absolute inset-y-0 left-2 md:left-6 flex items-center z-[10000] pointer-events-none">
            <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="pointer-events-auto p-2 md:p-3 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white rounded-full transition-all hover:scale-110 shadow-lg border border-white/10">
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          </div>
        )}
        {hasNext && (
          <div className="absolute inset-y-0 right-2 md:right-6 flex items-center z-[10000] pointer-events-none">
            <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="pointer-events-auto p-2 md:p-3 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white rounded-full transition-all hover:scale-110 shadow-lg border border-white/10">
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          </div>
        )}

        {/* Close Button */}
        <button onClick={onClose} className="absolute top-3 right-3 md:top-6 md:right-6 z-[10000] w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-md text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl border border-[#eaeaea]">
          <X size={20} strokeWidth={3} />
        </button>

        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 bg-white">
             <div className="w-10 h-10 border-4 border-[#eee] border-t-[#111] rounded-full animate-spin"></div>
             <p className="font-bold text-[#888] tracking-widest uppercase text-sm animate-pulse">Loading GitHub Data...</p>
          </div>
        ) : (
          <div data-lenis-prevent="true" className={`flex flex-col h-full overscroll-contain [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#ddd] [&::-webkit-scrollbar-thumb]:rounded-full text-[#111] ${isImageOpen ? 'overflow-hidden' : 'overflow-y-auto'}`}>
            
            {/* Top Section: Meta Info & Logo */}
            <div className="px-6 py-12 md:px-16 md:py-16 flex flex-col items-center justify-center border-b border-[#eee] bg-white text-center">
               <div className="w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 mb-6 md:mb-8 relative shrink-0">
                  <ImageWithFallback src={project.logo} alt={project.title} fallbackVariant="logo" className="w-full h-full object-contain drop-shadow-sm" />
               </div>
               
               <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
                 <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] md:text-xs font-black tracking-widest uppercase border border-emerald-100 flex items-center gap-1.5 shrink-0">
                   <Layers className="w-3 h-3 md:w-4 md:h-4" /> Web Application
                 </div>
                 {(data?.stargazers_count ?? 0) > 0 && (
                   <div className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] md:text-xs font-black tracking-widest uppercase border border-amber-100 flex items-center gap-1.5 shrink-0">
                     <Star className="w-3 h-3 md:w-4 md:h-4 fill-amber-500" /> {data?.stargazers_count} Stars
                   </div>
                 )}
               </div>
               
               <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-[#111] mb-4 md:mb-6">{project.title}</h2>
               <p className="text-lg md:text-2xl text-[#666] font-medium leading-relaxed max-w-4xl">{data?.description || project.about}</p>

               <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 md:gap-4 mt-8 md:mt-10 w-full md:w-auto">
                 <a 
                   href={data?.html_url || `https://github.com/ArshVermaGit/${project.repo}`} 
                   target="_blank" 
                   rel="noreferrer"
                   className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 bg-[#f4f4f5] text-[#111] border border-[#e4e4e7] rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#e4e4e7] transition-all shadow-sm hover:shadow-md hover:-translate-y-1 text-base md:text-lg"
                 >
                   <ImageWithFallback src="https://skillicons.dev/icons?i=github" fallbackVariant="icon" className="w-5 h-5" alt="Github" /> Repository
                 </a>
                 {data?.homepage && (
                   <a 
                     href={data.homepage} 
                     target="_blank" 
                     rel="noreferrer"
                     className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 bg-white border-2 border-[#111] text-[#111] rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#f9f9f9] transition-all shadow-sm hover:shadow-md hover:-translate-y-1 text-base md:text-lg"
                   >
                     <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6" /> Live Demo
                   </a>
                 )}
               </div>
            </div>

            {/* Bottom Section: Single Column Details */}
            <div className="px-6 py-12 md:px-16 md:py-20 bg-[#f9f9f9] flex-1">
               <div className="max-w-4xl mx-auto flex flex-col gap-12 md:gap-16">
                 
                 <section>
                   <h3 className="text-2xl md:text-3xl font-black text-[#111] flex items-center gap-3 mb-4 md:mb-6"><Sparkles className="text-indigo-500 w-6 h-6 md:w-7 md:h-7 shrink-0" /> About the Project</h3>
                   <p className="text-lg md:text-xl text-[#555] font-medium leading-relaxed">{project.about}</p>
                 </section>

                 <section>
                   <h3 className="text-2xl md:text-3xl font-black text-[#111] flex items-center gap-3 mb-4 md:mb-6"><Code className="text-emerald-500 w-6 h-6 md:w-7 md:h-7 shrink-0" /> Key Features</h3>
                   <ul className="flex flex-col gap-4">
                     {project.features.map((feature: string, i: number) => (
                       <li key={i} className="flex items-start gap-4">
                         <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                           <span className="text-sm md:text-base font-black">✓</span>
                         </div>
                         <span className="text-[#555] font-medium text-lg md:text-xl">{feature}</span>
                       </li>
                     ))}
                   </ul>
                 </section>

                 <section className="bg-white p-6 sm:p-8 md:p-12 rounded-[2rem] shadow-sm border border-[#eee]">
                   <h3 className="text-2xl md:text-3xl font-black text-[#111] mb-6 md:mb-8">Tech Stack & Infrastructure</h3>
                   <div className="flex flex-wrap gap-3 md:gap-4 mb-8">
                     {project.tech.map((tech: string, i: number) => (
                       <div key={i} className="px-4 py-3 md:px-6 md:py-4 bg-[#f9f9f9] border border-[#eee] rounded-2xl flex items-center gap-3 shadow-sm">
                         <ImageWithFallback src={`https://skillicons.dev/icons?i=${tech}`} fallbackVariant="icon" className="w-8 h-8 md:w-10 md:h-10 drop-shadow-sm" alt={tech} />
                         <span className="font-bold text-[#111] text-base md:text-lg capitalize">{tech}</span>
                       </div>
                     ))}
                   </div>
                   
                   <div className="flex items-center justify-between p-6 bg-[#f9f9f9] border border-[#eee] rounded-2xl">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-[#888] uppercase tracking-widest mb-1.5">Project Status</span>
                        <div className="flex items-center gap-2.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                          <span className="font-bold text-[#111] tracking-tight">Actively Maintained</span>
                        </div>
                      </div>
                      
                      {data?.license && (
                        <div className="flex flex-col text-right border-l border-[#ddd] pl-6">
                          <span className="text-xs font-black text-[#888] uppercase tracking-widest mb-1.5">License</span>
                          <span className="font-bold text-[#111] tracking-tight truncate max-w-[120px]" title={data.license.name}>{data.license.spdx_id || data.license.name}</span>
                        </div>
                      )}
                   </div>
                 </section>

                 {project.video && (
                   <section className="mb-12">
                     <div className="bg-[#111] border border-[#eee] rounded-[2rem] overflow-hidden shadow-xl w-full max-w-5xl mx-auto">
                       <div className="aspect-video relative overflow-hidden flex items-center justify-center bg-black">
                         <iframe 
                           src={`https://www.youtube.com/embed/${project.video.includes('v=') ? project.video.split('v=')[1]?.split('&')[0] : project.video.split('youtu.be/')[1]?.split('?')[0]}`}
                           className="w-full h-full"
                           title="YouTube video player"
                           frameBorder="0"
                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                           allowFullScreen
                         ></iframe>
                       </div>
                     </div>
                   </section>
                 )}

                 {project.screenshot && (
                   <section>
                     <h3 className="text-3xl font-black text-[#111] mb-8 text-center uppercase tracking-widest opacity-80 mt-10">Visuals & Metrics</h3>
                     
                     <div className="flex justify-center w-full">
                       <div onClick={() => setIsImageOpen(true)} className="w-full md:w-[calc(50%-1rem)] bg-white border border-[#eee] rounded-[2rem] overflow-hidden group shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                         <div className="aspect-[4/3] bg-white relative overflow-hidden flex items-center justify-center p-6 border-b border-[#eee]">
                           <ImageWithFallback 
                             src={project.screenshot} 
                             alt={`${project.title} Screenshot`} 
                             fallbackVariant="media"
                             className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" 
                           />
                         </div>
                         <div className="p-6 bg-white text-center">
                           <p className="text-lg font-bold text-[#333]">{project.title} Dashboard</p>
                         </div>
                       </div>
                     </div>
                   </section>
                 )}

               </div>
            </div>
            
          </div>
        )}
      </motion.div>

      {/* Image Viewer Sub-Modal */}
      <AnimatePresence>
        {isImageOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#111111]/80 backdrop-blur-md p-4 overscroll-none"
          >
            <button 
              onClick={() => setIsImageOpen(false)}
              className="absolute top-4 right-4 md:top-8 md:right-8 z-[10000] w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl border border-white/10"
            >
              <X size={20} strokeWidth={3} />
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} transition={{ type: "spring", bounce: 0.35, duration: 0.6 }}
              className="w-full max-w-5xl aspect-video glassCard border border-[#eaeaea] rounded-[2rem] shadow-2xl relative flex flex-col items-center justify-center bg-white/90 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <ImageWithFallback src={project.screenshot} fallbackVariant="media" className="w-full h-full object-contain p-2 md:p-6" alt={`${project.title} Screenshot`} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body
  );
}

function ProjectListItem({ project, onClick, idx }: { project: Project, onClick: () => void, idx: number }) {
  const [data, setData] = useState<RepoMeta | null>(null);

  useEffect(() => {
    async function fetchRepo() {
      try {
        const res = await fetch(`https://api.github.com/repos/ArshVermaGit/${project.repo}`);
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error(err);
      }
    }
    fetchRepo();
  }, [project.repo]);


  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 30 }} 
      whileInView={{ opacity: 1, scale: 1, y: 0 }} 
      viewport={{ once: true, margin: "-50px" }} 
      whileHover={{ scale: 1.03, y: -5, transition: { type: "spring", bounce: 0.5 } }}
      transition={{ duration: 0.8, delay: idx * 0.1, type: "spring", bounce: 0.4 }}
      className="group glassCard rounded-[3rem] p-2 flex flex-col relative cursor-pointer w-full max-w-[450px] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 mx-auto border border-[#eaeaea]"
      onClick={onClick}
    >
      <div className="flex-1 rounded-[2.5rem] bg-[#fafafa] border border-[#f0f0f0] flex flex-col relative overflow-hidden">
         {/* Cover Image Area */}
         <div className="w-full h-64 bg-white relative overflow-hidden flex items-center justify-center border-b border-[#eaeaea]">
           {/* Cool glowing background effect */}
           <div className="absolute inset-0 opacity-60">
              <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100/80 via-transparent to-transparent group-hover:scale-110 group-hover:from-purple-100/80 transition-all duration-1000"></div>
           </div>
           
           <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
           
           <ImageWithFallback 
             src={project.logo} 
             alt={project.title} 
             fallbackVariant="logo"
             fallbackClassName="w-32 h-32 md:w-40 md:h-40 rounded-3xl relative z-10"
             className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.15)] group-hover:scale-110 transition-transform duration-700 relative z-10" 
           />
           
           {/* Live Badge */}
           <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-md rounded-full border border-[#eaeaea] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981] animate-pulse"></span>
              <span className="text-[10px] font-black tracking-widest uppercase text-[#555]">Active</span>
           </div>
         </div>

         {/* Content Area */}
         <div className="flex-1 p-8 md:p-10 flex flex-col relative z-10 bg-white">
           <div className="flex items-start justify-between gap-4 mb-4">
              <h3 className="text-3xl font-black text-[#111] tracking-tight group-hover:text-blue-600 transition-colors line-clamp-1">{project.title}</h3>
              {(data?.stargazers_count ?? 0) > 0 && (
                <div className="flex items-center gap-1 shrink-0 px-3 py-1.5 bg-[#fffbf0] border border-[#fde68a] text-[#d97706] rounded-xl text-[11px] font-bold shadow-sm">
                   <Star size={12} className="fill-[#d97706]" /> {data?.stargazers_count}
                </div>
              )}
           </div>
           
           <p className="text-[#555] text-base md:text-lg leading-relaxed mb-8 line-clamp-2">
             {data?.description || project.about}
           </p>
           
           {/* Footer Area */}
           <div className="mt-auto flex items-center justify-between border-t border-[#f5f5f5] pt-6">
              <div className="flex items-center gap-2 overflow-hidden flex-wrap">
                 {project.tech.map((t: string) => (
                    <span key={t} className="px-3 py-1.5 bg-[#f8fafc] border border-[#e2e8f0] text-[#475569] rounded-xl text-[11px] font-bold tracking-widest uppercase shadow-sm group-hover:border-[#cbd5e1] transition-colors">
                       {t}
                    </span>
                 ))}
              </div>
              
              <div className="w-12 h-12 rounded-full bg-[#111] text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md shrink-0 group-hover:bg-blue-600 ml-4">
                <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
           </div>
         </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProjectIndex !== null) {
      document.body.style.overflow = 'hidden'; stopLenis();
    } else {
      document.body.style.overflow = 'unset'; startLenis();
    }
    return () => {
      document.body.style.overflow = 'unset'; startLenis();
    };
  }, [selectedProjectIndex]);

  return (
    <section id="works" className="py-32 px-6 bg-transparent text-[#111111] relative overflow-hidden isolate">

      

      
      <div className="max-w-[1280px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
          className="text-5xl md:text-8xl font-black tracking-tighter mb-16 text-[#111111] flex flex-col items-center justify-center text-center"
        >
          <div className="flex items-center justify-center gap-4 md:gap-6">
            <div className="p-3 md:p-4 bg-gradient-to-tr from-[#10b981] to-[#3b82f6] rounded-2xl md:rounded-3xl shadow-md transform -rotate-3">
              <Layers className="text-white w-10 h-10 md:w-16 md:h-16" strokeWidth={2.5} />
            </div>
            Featured Work
          </div>
          <span className="text-xl md:text-2xl text-[#888888] font-medium tracking-tight mt-6">Selected open-source projects.</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full max-w-7xl mx-auto">
          {projects.map((project, idx) => (
            <ProjectListItem 
              key={idx} 
              project={project} 
              idx={idx} 
              onClick={() => setSelectedProjectIndex(idx)} 
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProjectIndex !== null && (
          <ProjectModal 
            project={projects[selectedProjectIndex]} 
            onClose={() => setSelectedProjectIndex(null)}
            onPrev={() => setSelectedProjectIndex(selectedProjectIndex - 1)}
            onNext={() => setSelectedProjectIndex(selectedProjectIndex + 1)}
            hasPrev={selectedProjectIndex > 0}
            hasNext={selectedProjectIndex < projects.length - 1}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
