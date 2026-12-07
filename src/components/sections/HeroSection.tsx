import { useState, useEffect, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { startLenis, stopLenis } from '../../utils/lenis';

function ResumeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'; 
    document.documentElement.style.overflow = 'hidden';
    stopLenis();
    return () => { 
      document.body.style.overflow = ''; 
      document.documentElement.style.overflow = '';
      startLenis(); 
    };
  }, []);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#111111]/80 backdrop-blur-md p-4 md:p-10 overscroll-none"
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} transition={{ type: "spring", bounce: 0.35, duration: 0.6 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl h-full max-h-[90vh] bg-white rounded-[2rem] overflow-hidden flex flex-col shadow-2xl relative"
      >
        <div className="px-8 py-6 bg-white border-b border-[#eee] flex items-center justify-between shrink-0 gap-4">
          <h3 className="text-2xl font-black text-[#111] tracking-tight">Resume</h3>
          <div className="flex items-center gap-4">
            <a href="/hero/resume.pdf" download className="flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-[#111] text-white rounded-full font-bold text-xs md:text-sm hover:bg-black transition-colors shrink-0">
               Download <Download size={16} className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </a>
            <button onClick={onClose} aria-label="Close modal" className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-md border border-[#eaeaea] shrink-0">
              <X size={20} strokeWidth={3} />
            </button>
          </div>
        </div>

        <div className="flex-1 w-full bg-[#ebebeb] relative overflow-hidden" data-lenis-prevent="true">
          <iframe 
            src="/hero/resume.pdf#view=FitH" 
            className="w-full h-full border-none"
            title="Resume"
          />
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default function HeroSection({ imageRef }: { imageRef: RefObject<HTMLDivElement | null> }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-32 px-6 overflow-hidden bg-transparent">

      {/* Flawless Fade Masked Background Image (Mobile) */}
      <div
        className="absolute inset-0 z-0 pointer-events-none block md:hidden"
        style={{
          backgroundImage: "url('/hero/landing-dark.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          WebkitMaskImage: 'linear-gradient(to top, transparent 0%, transparent 100px, black 400px)',
          maskImage: 'linear-gradient(to top, transparent 0%, transparent 100px, black 400px)'
        }}
      >
        {/* Subtle dark overlay so white text remains readable */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Flawless Fade Masked Background Image (Desktop) */}
      <div
        className="absolute inset-0 z-0 pointer-events-none hidden md:block"
        style={{
          backgroundImage: "url('/hero/landing.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 400px)',
          maskImage: 'linear-gradient(to top, transparent 0%, black 400px)'
        }}
      >
        {/* Subtle dark overlay so white text remains readable */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto text-center flex flex-col items-center -mt-16 md:-mt-24">

        {/* Massive Typography (Invisible to maintain layout spacing) */}
        <h1
          className="text-[14vw] md:text-[11vw] leading-[0.95] tracking-tighter font-bold mx-auto max-w-full break-words opacity-0 pointer-events-none select-none"
          style={{
            fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif",
          }}
        >
          Hey, I'm<br />Arsh Verma
        </h1>

        {/* Profile Picture Placeholder Slot */}
        <div
          ref={imageRef}
          className="mt-8 relative z-20 w-48 h-56 md:w-64 md:h-72 rounded-[2rem] bg-transparent opacity-0"
        />
      </div>

      {/* Footer-like elements of the hero */}
      <div className="absolute bottom-10 left-6 right-6 md:bottom-12 md:left-12 md:right-12 z-30 flex flex-col-reverse md:flex-row items-center justify-between gap-4">
        <motion.button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          whileHover={{ y: -5, scale: 1.05 }}
          className="bg-[#f4f4f2]/90 backdrop-blur-3xl shadow-[0_20px_40px_rgba(0,0,0,0.2)] border border-white w-full md:w-auto px-6 py-3 rounded-full transition-all cursor-pointer flex items-center justify-center gap-2 group text-xs md:text-sm font-black tracking-widest uppercase text-[#111111]"
        >
          <span className="relative flex h-2.5 w-2.5 group-hover:-translate-y-0.5 transition-transform">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          Open To Opportunities
        </motion.button>

        <motion.button onClick={() => setIsModalOpen(true)} whileHover={{ y: -5, scale: 1.05 }} className="bg-[#f4f4f2]/90 backdrop-blur-3xl shadow-[0_20px_40px_rgba(0,0,0,0.2)] border border-white w-full md:w-auto px-6 py-3 rounded-full text-xs md:text-sm font-black uppercase tracking-widest text-[#111111] transition-all flex items-center justify-center gap-2 group">
          View Resume <Download size={18} strokeWidth={2.5} className="group-hover:-translate-y-1 transition-transform text-[#111]" />
        </motion.button>
      </div>

      <AnimatePresence>
        {isModalOpen && <ResumeModal onClose={() => setIsModalOpen(false)} />}
      </AnimatePresence>

    </section>
  )
}
