'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function SectionFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: 'WHAT TYPES OF HOMES ARE AVAILABLE?', a: 'We offer a limited collection of duplex residences, crown penthouses, and bespoke aurelia suites, each featuring private outdoor terraces and expansive forest views.' },
    { q: 'WHAT MAKES      La Marine RESIDENCE UNIQUE?', a: 'Our commitment to architectural integrity, total privacy, and a wellness-focused ecosystem sets us apart as a landmark of modern luxury.' },
    { q: 'WHAT WELLNESS AMENITIES ARE AVAILABLE?', a: 'From our biophilic fitness center to the private meditation grottos and hydrotherapy circuit, every amenity is designed for holistic health.' },
    { q: 'HOW PRIVATE AND SECURE IS THE COMMUNITY?', a: 'The community features discrete 24/7 security, private subterranean parking, and direct-to-suite elevator access for ultimate anonymity.' }
  ];

  return (
    <section className="section-luxe" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', minHeight: 'auto', paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div style={{ maxWidth: '60rem', margin: '0 auto', width: '100%' }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: '3rem', opacity: 0.4 }}> (QUESTIONS) </span>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{ width: '100%', padding: '2rem 0', background: 'none', border: 'none', cursor: 'none !important', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}
              >
                <span style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 500, letterSpacing: '0.2em' }}>0{i + 1}</span>
                <h3 className="heading-serif" style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  color: openIndex === i ? '#fff' : 'rgba(255,255,255,0.4)',
                  transition: 'color 0.5s var(--ease-premium)'
                }}>
                  {faq.q}
                </h3>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div style={{ paddingBottom: '2rem', paddingTop: '0.5rem', paddingLeft: '5vw', paddingRight: '5vw', display: 'flex', justifyContent: 'center' }}>
                      <p style={{ fontSize: '0.95rem', fontWeight: 300, color: 'rgba(255,255,255,0.5)', lineHeight: 2, maxWidth: '40rem', textAlign: 'center' }}>
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
