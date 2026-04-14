'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function UICollection() {
  return (
    <section className="relative min-h-[140vh] bg-[#050505] overflow-hidden py-32 px-[5vw]">
      
      {/* Header Area */}
      <div className="flex justify-between items-start mb-40 relative z-30 px-[3vw]">
         <div className="flex flex-col gap-6 text-[0.65rem] uppercase tracking-[0.4em] text-white/30">
            <span className="text-white">Lumiere Duplex</span>
            <span className="hover:text-white transition-colors">Crown Penthouse</span>
            <span className="hover:text-white transition-colors">Aurelia Suites</span>
         </div>
         <button className="px-10 py-3 border border-white/20 text-[0.65rem] uppercase tracking-[0.3em] font-medium hover:bg-white hover:text-black transition-all duration-500">
            Book a Visit
         </button>
      </div>

      {/* The Triptych: 3 Vertical Panels */}
      <div className="relative h-[80vh] flex items-center justify-center gap-10">
        
        {/* Giant Overlap Title */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 pointer-events-none overflow-hidden">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(5rem,15vw,18rem)] leading-[0.75] heading-serif text-center uppercase tracking-[-0.05em] whitespace-nowrap overflow-visible"
          >
            LUMIERE DUPLEX<br />
            <span className="italic pl-[10vw]">RESIDENCES</span>
          </motion.h2>
        </div>

        <div className="flex-1 h-full relative overflow-hidden grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 group">
           <Image src="/collection_wide_villa_1776061291326.png" alt="Res Exterior" fill className="object-cover group-hover:scale-110 transition-transform duration-[3000ms]" />
        </div>
        <div className="flex-[0.8] h-[110%] relative overflow-hidden z-10 brightness-75 border-x border-white/10">
           <Image src="/collection_wide_villa_1776061291326.png" alt="Res Mid" fill className="object-cover" />
        </div>
        <div className="flex-1 h-full relative overflow-hidden grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 group">
           <Image src="/vision_section_night_living_room_1776060877223.png" alt="Res Interior" fill className="object-cover group-hover:scale-110 transition-transform duration-[3000ms]" />
        </div>
      </div>

      {/* Footer detail */}
      <div className="mt-20 text-center">
         <span className="text-[0.6rem] uppercase tracking-[0.6em] text-white/10 italic">Archival Vision · 2026 Edition</span>
      </div>

    </section>
  );
}
