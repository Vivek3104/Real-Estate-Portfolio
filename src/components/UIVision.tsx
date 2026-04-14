'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function UIVision() {
  return (
    <section className="min-h-screen bg-[#050505] flex flex-col md:flex-row items-center relative overflow-hidden">
      
      {/* Left: Vast Architectural Image */}
      <div className="w-full md:w-[60%] h-[70vh] md:h-screen relative overflow-hidden">
         <motion.div 
            initial={{ scale: 1.2 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
         >
            <Image 
                src="/vision_section_night_living_room_1776060877223.png" 
                alt="Vision Hero" 
                fill 
                className="object-cover" 
            />
         </motion.div>
         {/* Subtle overlay */}
         <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Right: Asymmetric Title Block */}
      <div className="w-full md:w-[40%] px-[8vw] py-32 relative z-10">
         <div className="flex flex-col items-end text-right">
            <motion.span 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 0.3, x: 0 }}
               className="eyebrow block mb-16 tracking-[0.5em]"
            >
               (OUR BELIEFS)
            </motion.span>
            <motion.h2 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
               className="text-[clamp(4.5rem,9vw,9rem)] leading-[0.82] heading-serif uppercase tracking-tight"
            >
               A VISION<br />
               <span className="italic font-light opacity-50 block mr-[-2vw]">OF INSPIRED</span>
               LIVING
            </motion.h2>
         </div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute top-[20%] right-[10%] w-px h-[30%] bg-white/[0.05] hidden md:block" />

    </section>
  );
}
