'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface ScrollytellingSectionProps {
  beat: string;
  title: string;
  description: string;
  alignment: 'left' | 'right' | 'center';
  isHero?: boolean;
}

export default function ScrollytellingSection({
  beat,
  title,
  description,
  alignment = 'center',
  isHero = false
}: ScrollytellingSectionProps) {
  const ref = useRef(null);
  
  const isInView = useInView(ref, { 
    margin: "-25% 0px -25% 0px",
    once: false 
  });

  const alignmentStyles = {
    left: 'flex-start',
    right: 'flex-end',
    center: 'center'
  };

  const textAlign = {
    left: 'left' as const,
    right: 'right' as const,
    center: 'center' as const
  };

  return (
    <div
      ref={ref}
      style={{
        height: '110vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 10vw',
        position: 'relative',
        alignItems: alignmentStyles[alignment],
        textAlign: textAlign[alignment],
        zIndex: 50
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -60 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ maxWidth: '56rem' }}
      >
        <span className="eyebrow" style={{ display: 'block', marginBottom: '1.5rem', opacity: 0.4 }}>({beat})</span>
        <h2 
          className="heading-serif uppercase"
          style={{ 
            fontSize: isHero ? 'clamp(3.5rem, 8vw, 7rem)' : 'clamp(3rem, 6vw, 6rem)', 
            lineHeight: 0.85,
            letterSpacing: '-0.03em'
          }}
        >
          {title.split(' ')[0]}<br />
          <span style={{ fontStyle: 'italic', fontWeight: 300, opacity: 0.5, paddingLeft: '5vw' }}>
            {title.split(' ').slice(1).join(' ')}
          </span>
        </h2>
        <p style={{ marginTop: '3rem', fontSize: '0.9rem', fontWeight: 300, opacity: 0.4, lineHeight: 1.8, maxWidth: '32rem' }}>
          {description}
        </p>
      </motion.div>
    </div>
  );
}
