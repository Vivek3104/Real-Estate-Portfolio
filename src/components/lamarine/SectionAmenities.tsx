'use client';

import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const CHAPTERS = [
  {
    id: 1,
    title: "WELLNESS-CENTERED AMENITIES",
    desc: "From private fitness studios to guided meditation sessions, our amenities are designed to enhance your well-being and foster a sense of harmony.",
    imgBg: "/amenity_spa.png",
    imgFg: "/amenity_gym.png",
    accent: "WELLNESS"
  },
  {
    id: 2,
    title: "ART-INSPIRED SPACES",
    desc: "Where creativity meets architectural soul. A space for makers and thinkers alike, fostering an environment of continuous inspiration and expression.",
    imgBg: "/amenity_art.png",
    imgFg: "/amenity_atelier.png", // Reusing atelier from previous generation
    accent: "CREATIVITY"
  },
  {
    id: 3,
    title: "BOTANICAL SANCTUARIES",
    desc: "Oxygen-rich environments where nature is not an interruption, but an extension of the home, promoting vitality and deep reconnection.",
    imgBg: "/amenity_nature.png",
    imgFg: "/vision_inspired_living.png", // Reusing vision interior as secondary
    accent: "NATURE"
  }
];

function SlitReveal({ isVisible }: { isVisible: boolean }) {
    const bars = Array.from({ length: 8 });
    return (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', zIndex: 100, pointerEvents: 'none' }}>
            {bars.map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: isVisible ? 1 : 0 }}
                    transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    style={{ 
                        flex: 1, 
                        background: '#000', 
                        transformOrigin: i % 2 === 0 ? 'top' : 'bottom'
                    }}
                />
            ))}
        </div>
    );
}

export default function SectionAmenities() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const [activeChapter, setActiveChapter] = useState(0);
  const [inTransition, setInTransition] = useState(false);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
        const chapter = Math.min(Math.floor(v * CHAPTERS.length), CHAPTERS.length - 1);
        if (chapter !== activeChapter) {
            setInTransition(true);
            setTimeout(() => {
                setActiveChapter(chapter);
                setInTransition(false);
            }, 800);
        }
    });
  }, [activeChapter, scrollYProgress]);

  const current = CHAPTERS[activeChapter];

  return (
    <div ref={containerRef} style={{ position: 'relative', height: '400vh', background: '#000' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', padding: '0 8vw' }}>
        
        {/* Slit Animation Overlay */}
        <SlitReveal isVisible={inTransition} />

        <AnimatePresence mode="wait">
          <motion.div 
            key={activeChapter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '5vw', width: '100%', alignItems: 'center' }}
          >
            
            {/* Left Narrative */}
            <div style={{ position: 'relative' }}>
               <div style={{ width: '1px', height: '100px', background: 'rgba(255,255,255,0.2)', marginBottom: '3rem' }} />
               <motion.span 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 0.4, x: 0 }}
                 className="eyebrow" 
                 style={{ display: 'block', marginBottom: '2rem' }}
               >
                 ({current.accent})
               </motion.span>
               <motion.h2 
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="heading-serif uppercase" 
                 style={{ fontSize: 'clamp(3rem, 6vw, 6.5rem)', lineHeight: 0.9, letterSpacing: '-0.02em', color: '#fff', marginBottom: '4rem' }}
               >
                 {current.title.split('-').map((word, i) => (
                    <span key={i} style={{ display: 'block' }}>{word}</span>
                 ))}
               </motion.h2>
               <motion.p 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 0.6 }}
                 style={{ maxWidth: '24rem', fontSize: '1rem', lineHeight: 1.8, color: '#fff', fontWeight: 300 }}
               >
                 {current.desc}
               </motion.p>
            </div>

            {/* Right Interactive Images */}
            <div style={{ position: 'relative', height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                
                {/* Background Image (Large) */}
                <motion.div 
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                    style={{ width: '80%', height: '100%', position: 'absolute', right: 0, overflow: 'hidden', zIndex: 5 }}
                >
                    <Image src={current.imgBg} alt="Background" fill className="object-cover" style={{ filter: 'brightness(0.6)' }} />
                </motion.div>

                {/* Foreground Image (Asymmetric overlap) */}
                <motion.div 
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ width: '50%', height: '60%', position: 'absolute', left: '-10%', zIndex: 10, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.8)' }}
                >
                    <Image src={current.imgFg} alt="Foreground" fill className="object-cover" />
                </motion.div>

                {/* Vertical Geometric Lines */}
                <div style={{ position: 'absolute', top: '-10%', right: '5%', width: '1px', height: '120%', background: 'rgba(255,255,255,0.05)', zIndex: 1 }} />
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
      
      {/* Scroll Indicator */}
      <div style={{ position: 'sticky', top: '90vh', width: '100%', textAlign: 'center', opacity: 0.2 }}>
          <span className="eyebrow" style={{ fontSize: '0.6rem' }}>SCROLL TO DISCOVER CHAPTER 0{activeChapter + 1}</span>
      </div>

    </div>
  );
}