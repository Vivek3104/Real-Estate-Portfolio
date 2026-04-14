'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

const RESIDENCES = [
  {
    id: 1,
    title: "LUMIÈRE DUPLEX",
    subtitle: "RESIDENCES",
    image: "/living_lumiere.png",
    category: "EDITION 01"
  },
  {
    id: 2,
    title: "CROWN PENTHOUSE",
    subtitle: "RESIDENCES",
    image: "/living_penthouse.png",
    category: "EDITION 02"
  },
  {
    id: 3,
    title: "AURELIA SUITES",
    subtitle: "RESIDENCES",
    image: "/living_aurelia.png",
    category: "EDITION 03"
  }
];

export default function SectionCollection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % RESIDENCES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + RESIDENCES.length) % RESIDENCES.length);
  };

  const setIndex = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="section-luxe" style={{ background: '#000000', minHeight: '100vh', overflow: 'hidden', padding: '0' }}>

      {/* Editorial Header */}
      <div style={{ position: 'absolute', top: '5vh', left: '5vw', right: '5vw', display: 'flex', justifyContent: 'space-between', zIndex: 100 }}>
        <span className="eyebrow" style={{ opacity: 0.6 }}>(OUR LIVINGS)</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {RESIDENCES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              style={{ background: 'none', border: 'none', color: '#fff', fontSize: '0.7rem', opacity: activeIndex === i ? 1 : 0.2, cursor: 'pointer', transition: 'opacity 0.5s' }}
            >
              ({(i + 1).toString().padStart(2, '0')})
            </button>
          ))}
        </div>
      </div>

      <div style={{ position: 'relative', height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

        {/* Infinite Circular Slider Architecture */}
        <div style={{ position: 'relative', width: '100%', height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

          {RESIDENCES.map((item, index) => {
            // Circular Offset Calculation
            let offset = index - activeIndex;
            if (offset > 1) offset -= RESIDENCES.length;
            if (offset < -1) offset += RESIDENCES.length;

            const isActive = index === activeIndex;

            return (
              <motion.div
                key={item.id}
                initial={false}
                animate={{
                  x: `${offset * 45}vw`,
                  scale: isActive ? 1 : 0.75,
                  opacity: isActive ? 1 : 0.5, /* Increased visibility from 0.2 */
                  zIndex: isActive ? 20 : 10,
                  filter: isActive ? 'blur(0px)' : 'blur(2px)' /* Reduced blur from 5px */
                }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setIndex(index)}
                style={{
                  position: 'absolute',
                  width: '35vw',
                  aspectRatio: '9/14',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  background: '#111',
                  borderRadius: '2px'
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  style={{ filter: isActive ? 'brightness(1)' : 'brightness(0.5)', transition: 'all 1s' }} /* Increased brightness from 0.3 */
                />

                <motion.div
                  whileHover={{ opacity: 1 }}
                  style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.05)', opacity: 0, transition: '0.5s' }}
                />
              </motion.div>
            );
          })}

          {/* Overlapping Text - Exact Match to Reference */}
          <div style={{ position: 'absolute', zIndex: 30, pointerEvents: 'none', textAlign: 'center', width: '100%' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="heading-serif" style={{ fontSize: 'clamp(3rem, 7vw, 9.5rem)', color: '#fff', lineHeight: 0.75, letterSpacing: '-0.04em', textTransform: 'uppercase' }}>
                  {RESIDENCES[activeIndex].title}<br />
                  <span style={{ fontStyle: 'italic', fontWeight: 300, opacity: 0.5 }}>{RESIDENCES[activeIndex].subtitle}</span>
                </h2>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>

      {/* Manual Controls Overlay */}
      <div style={{ position: 'absolute', bottom: '10vh', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '4rem', alignItems: 'center' }}>
        <button onClick={handlePrev} className="eyebrow" style={{ background: 'none', border: 'none', cursor: 'copy', opacity: 0.4 }}>PREV</button>
        <div style={{ width: '40px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
        <button onClick={handleNext} className="eyebrow" style={{ background: 'none', border: 'none', cursor: 'copy', opacity: 0.4 }}>NEXT</button>
      </div>

    </section>
  );
}
