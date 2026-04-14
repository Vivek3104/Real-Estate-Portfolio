'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function SectionVision() {
  return (
    <section className="section-luxe" style={{ background: '#000000', padding: 0, minHeight: '120vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      
      {/* 50/50 Split Container */}
      <div style={{ display: 'flex', width: '100%', height: '100vh', position: 'relative' }}>
        
        {/* Left: Atmospheric Living Room Image */}
        <div style={{ width: '50%', height: '100%', position: 'relative', overflow: 'hidden' }}>
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%', height: '100%' }}
          >
            <Image 
              src="/vision_inspired_living.png" 
              alt="Inspired Living Interior" 
              fill 
              className="object-cover"
              style={{ filter: 'brightness(0.7) contrast(1.1)' }}
            />
          </motion.div>
          {/* Subtle gradient overlay to merge with black */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 80%, rgba(0,0,0,0.4))' }} />
        </div>

        {/* Right: Pure Black Void */}
        <div style={{ width: '50%', height: '100%', background: '#000000', position: 'relative' }}>
          {/* Bottom Right Descriptive Copy */}
          <div style={{ position: 'absolute', bottom: '15%', right: '10%', maxWidth: '22rem', textAlign: 'left' }}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              style={{ fontSize: '0.9rem', lineHeight: 1.8, color: '#fff', fontWeight: 300 }}
            >
              To inspire and nurture an enriched lifestyle that harmonizes beauty, wellness, and cultural connection, creating a sanctuary that feels like home.
            </motion.p>
          </div>
        </div>

      </div>

      {/* Overlapping Typography (Positioned across the split) */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 10 }}>
        <div style={{ width: '100vw', paddingLeft: '35vw' }}>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="heading-serif uppercase"
            style={{ 
              fontSize: 'clamp(5rem, 10vw, 11rem)', 
              lineHeight: 0.8, 
              color: '#fff', 
              letterSpacing: '-0.04em',
              textShadow: '0 20px 80px rgba(0,0,0,0.5)'
            }}
          >
            <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 1.5 }}
                style={{ display: 'block' }}
            >
                A VISION OF
            </motion.span>
            <motion.span 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 0.8, x: 0 }}
                transition={{ delay: 0.5, duration: 1.5 }}
                style={{ display: 'block', fontStyle: 'italic', fontWeight: 300 }}
            >
                INSPIRED LIVING
            </motion.span>
          </motion.h2>
        </div>
      </div>

    </section>
  );
}
