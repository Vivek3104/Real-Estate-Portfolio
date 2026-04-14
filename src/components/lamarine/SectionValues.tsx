'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, Wind, Eye, Droplet, Sun } from 'lucide-react';

const valueCards = [
  { icon: Shield, title: 'SECURITY', desc: 'Bespoke encryption and physical safeguards.' },
  { icon: Zap, title: 'ENERGY', desc: 'Self-sustaining solar glass integration.' },
  { icon: Wind, title: 'AIR', desc: 'High-performance filtration and biophilia.' },
  { icon: Eye, title: 'PRIVACY', desc: 'Surgical landscape design for seclusion.' },
  { icon: Droplet, title: 'WATER', desc: 'Closed-loop purification and recycling.' },
  { icon: Sun, title: 'LIGHT', desc: 'Circadian-synchronized lighting systems.' },
];

export default function SectionValues() {
  return (
    <section className="section-luxe" style={{ background: 'var(--bg-deep)' }}>
      <div style={{ marginBottom: '10rem', textAlign: 'left' }}>
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          className="eyebrow"
          style={{ display: 'block', marginBottom: '3rem' }}
        >
          (ECOSYSTEM)
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="heading-serif uppercase"
          style={{ fontSize: 'clamp(4rem, 8vw, 12rem)', lineHeight: 0.8 }}
        >
          SURGICAL<br />
          <span style={{ fontStyle: 'italic', fontWeight: 300, opacity: 0.4 }}>INTEGRATION</span>
        </motion.h2>
      </div>

      <div className="grid-luxe" style={{ gap: '2px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.05)' }}>
        {valueCards.map((card, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: i * 0.1, duration: 1 }}
            className="glass"
            style={{ 
              gridColumn: 'span 4', 
              padding: '6rem 4rem', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '3rem',
              minHeight: '400px'
            }}
          >
            <card.icon size={32} strokeWidth={1} style={{ opacity: 0.3 }} />
            <div>
              <h3 className="heading-serif" style={{ fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: '1.5rem', letterSpacing: '0.1em' }}>
                {card.title}
              </h3>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.5)', fontWeight: 300 }}>
                {card.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
