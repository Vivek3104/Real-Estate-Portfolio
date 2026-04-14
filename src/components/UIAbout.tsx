'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function UIAbout() {
  return (
    <section className="section-luxe" style={{ background: '#000000', paddingLeft: '10vw', paddingRight: '10vw', minHeight: '120vh', display: 'flex', alignItems: 'center' }}>
      <div className="grid-luxe" style={{ alignItems: 'flex-start', width: '100%', gap: '6vw' }}>

        {/* Left Column: Heading (Corrected Size to prevent Cutting) */}
        <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', minHeight: '60vh' }}>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="heading-serif uppercase"
            style={{
              fontSize: 'clamp(2.5rem, 4.5vw, 4rem)', /* Aggressively downsized to match reference */
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: '#fff',
              whiteSpace: 'nowrap' /* Prevent unwanted wrapping */
            }}
          >
            <span style={{ fontStyle: 'italic', fontWeight: 300 }}>TIMELESS</span><br />
            DESIGN<br />
            <span style={{ fontStyle: 'italic', fontWeight: 300 }}>WELLNESS-</span><br />
            FOCUSED<br />
            LIVING
          </motion.h2>
        </div>

        {/* Center Column: Tall Portrait Image (Refined narrowing) */}
        <div style={{ gridColumn: 'span 4', display: 'flex', justifyContent: 'center' }}>
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '28vw', /* Slightly narrower to match reference */
              aspectRatio: '9/16',
              overflow: 'hidden',
              background: '#111',
              boxShadow: '0 40px 100px rgba(0,0,0,0.9)'
            }}
          >
            <Image
              src="/     La Marine_living_room_editorial_portrait.png"
              alt="Luxury Minimalist Living Room"
              fill
              className="object-cover"
              style={{ filter: 'brightness(0.9)' }}
            />
          </motion.div>
        </div>

        {/* Right Column: Editorial Copy (Top Aligned) */}
        <div style={{ gridColumn: 'span 4', textAlign: 'left', paddingTop: '2rem' }}>
          <div style={{ maxWidth: '18rem' }}>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1.2 }}
              style={{ fontSize: '1rem', lineHeight: 1.6, color: '#fff', fontWeight: 300, marginBottom: '8rem' }}
            >
              a holistic approach<br />to luxury living.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 0.4, y: 0 }}
              transition={{ delay: 0.9, duration: 1.2 }}
              style={{ fontSize: '0.85rem', lineHeight: 2, color: '#fff', fontWeight: 300, maxWidth: '16rem' }}
            >
              Whether you’re seeking a serene retreat, cultural hub, or a space that fosters personal growth,      La Marine Residence offers it all.
            </motion.p>
          </div>
        </div>

      </div>
    </section>
  );
}
