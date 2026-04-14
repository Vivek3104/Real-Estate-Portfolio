'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const PHILOSOPHY = [
  { id: 1, title: 'HOLISTIC WELL-BEING', desc: 'Spaces designed to nurture the mind, body, and soul.' },
  { id: 2, title: 'DISCRETION & EXCLUSIVITY', desc: 'Privacy and personal growth at the forefront.' },
  { id: 3, title: 'CULTURAL CONTEXT', desc: 'A dialogue between local wisdom and global architectural standards.' },
  { id: 4, title: 'COMMUNITY & BELONGING', desc: 'Fostering deep connections within a refined social fabric.' },
  { id: 5, title: 'SUSTAINABLE FUTURE', desc: 'Self-sustaining energy and closed-loop resource management.' },
];

export default function SectionPhilosophy() {
  return (
    <section className="section-luxe" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', background: '#000', padding: 0 }}>

      {/* Background Hero */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Image
          src="/philosophy_bg.png"
          alt="Philosophy Background"
          fill
          className="object-cover"
          style={{ filter: 'brightness(0.5)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.8) 100%)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 10, padding: '6vh 8vw' }}>

        {/* Top Header Narrative */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '4vh' }}>
          <div style={{ maxWidth: '30rem', textAlign: 'right' }}>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              transition={{ duration: 1 }}
              style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#fff', fontWeight: 300, marginBottom: '2rem' }}
            >
              At      La Marine Residence, we believe that a home is more than a physical space — it's a reflection of your aspirations, well-being, and values.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.8 }}
              transition={{ delay: 0.5, duration: 1 }}
              style={{ fontSize: '1.2rem', lineHeight: 1.3, color: '#fff', fontStyle: 'italic', fontWeight: 300 }}
            >
              Our mission is to immerse you in a lifestyle that balances refined aesthetics, architectural excellence, and a profound sense of community.
            </motion.p>
          </div>
        </div>

        {/* Frosted Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5vw', gridRowGap: '2vw' }}>
          {PHILOSOPHY.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(30px) saturate(1.5)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '2rem 2.5rem',
                minHeight: '280px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                textAlign: 'center',
                position: 'relative',
                boxShadow: '0 30px 60px rgba(0,0,0,0.3)'
              }}
            >
              {/* Index Indicator */}
              <span className="eyebrow" style={{ position: 'absolute', top: '15%', left: '10%', opacity: 0.3 }}>
                ({item.id})
              </span>

              <h3 className="heading-serif" style={{ fontSize: '2rem', color: '#fff', marginBottom: '1.5rem', lineHeight: 1, letterSpacing: '-0.02em' }}>
                {item.title.split(' ').map((word, idx) => (
                  <span key={idx} style={{ display: word === '&' ? 'inline' : 'block' }}>
                    {word}{' '}
                  </span>
                ))}
              </h3>

              <div style={{ width: '30px', height: '1px', background: 'rgba(255,255,255,0.2)', margin: '0 auto 1.5rem' }} />

              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.6, maxWidth: '16rem', margin: '0 auto', fontWeight: 300 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}
