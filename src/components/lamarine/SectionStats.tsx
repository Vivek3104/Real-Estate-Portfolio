'use client';

import { motion } from 'framer-motion';

function LuxuryStat({ 
  value, 
  suffix, 
  subtext, 
  itemStyle,
  delay = 0 
}: { 
  value: string, 
  suffix?: string, 
  subtext: string,
  itemStyle?: React.CSSProperties,
  delay?: number
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', ...itemStyle }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline' }}>
        <h3 className="heading-serif" style={{ fontSize: 'clamp(4rem, 8vw, 8rem)', fontWeight: 300, color: '#fff', lineHeight: 0.9 }}>
          {value}
        </h3>
        {suffix && (
          <span className="heading-serif" style={{ fontSize: '1.5rem', fontStyle: 'italic', fontWeight: 300, color: '#fff', marginLeft: '0.5rem', opacity: 0.8 }}>
            {suffix}
          </span>
        )}
      </div>
      <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', fontWeight: 300, maxWidth: '14rem', lineHeight: 1.5 }}>
        {subtext}
      </p>
    </motion.div>
  );
}

export default function SectionStats() {
  return (
    <section className="section-luxe" style={{ background: '#000000', minHeight: '100vh', padding: '10vh 8vw', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      
      {/* Container to hold all stats in one view */}
      <div style={{ position: 'relative', height: '100%', width: '100%', flex: 1, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gridTemplateRows: 'repeat(12, 1fr)' }}>
        
        {/* Stat 1: Top Right */}
        <LuxuryStat 
          value="60" 
          suffix="%" 
          subtext="green spaces for tranquility & wellness."
          delay={0.1}
          itemStyle={{ gridColumn: '8 / span 2', gridRow: '2 / span 3' }}
        />

        {/* Stat 2: Top Right (Far) */}
        <LuxuryStat 
          value="30" 
          subtext="exclusive residences, each tailored for comfort & elegance."
          delay={0.2}
          itemStyle={{ gridColumn: '10 / span 3', gridRow: '3 / span 3' }}
        />

        {/* Stat 3: Middle Left */}
        <div style={{ gridColumn: '2 / span 5', gridRow: '6 / span 4' }}>
            <motion.div 
                initial={{ opacity: 0, x: -30 }} 
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.5, delay: 0.3 }}
                style={{ display: 'flex', flexDirection: 'column' }}
            >
                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                    <h3 className="heading-serif" style={{ fontSize: 'clamp(4rem, 8vw, 8rem)', fontWeight: 300, color: '#fff' }}>150k</h3>
                    <span className="heading-serif" style={{ fontSize: '1.5rem', fontStyle: 'italic', fontWeight: 300, color: '#fff', marginLeft: '0.75rem', opacity: 0.6 }}>sq. ft.</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', fontWeight: 300, maxWidth: '14rem', lineHeight: 1.5, marginTop: '0.5rem' }}>
                    green spaces for tranquility & wellness.
                </p>
            </motion.div>
        </div>

        {/* Stat 4: Bottom Center Focal */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, delay: 0.4 }}
            style={{ 
                gridColumn: '5 / span 4', 
                gridRow: '10 / span 3',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'baseline' 
            }}
        >
          <h3 className="heading-serif" style={{ fontSize: 'clamp(6rem, 12vw, 12rem)', fontWeight: 300, color: '#fff' }}>
            24/7
          </h3>
        </motion.div>

      </div>

      <div style={{ position: 'absolute', bottom: '5vh', left: '8vw' }}>
         <span className="eyebrow" style={{ opacity: 0.2 }}>(DATA REPOSITORY 2026)</span>
      </div>

    </section>
  );
}
