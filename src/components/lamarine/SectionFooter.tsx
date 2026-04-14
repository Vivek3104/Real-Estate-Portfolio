'use client';

import { motion } from 'framer-motion';

export default function SectionFooter() {
   const currentYear = new Date().getFullYear();

   return (
      <footer style={{ padding: '8rem 10vw', background: 'var(--bg-deep)', borderTop: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>

         {/* Massive wordmark overlay background */}
         <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', opacity: 0.02 }}>
            <h2 className="heading-serif" style={{ fontSize: '25vw', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', userSelect: 'none' }}>     La Marine</h2>
         </div>

         <div style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4rem', alignItems: 'start' }}>

            {/* Column 1: Wordmark */}
            <div style={{ gridColumn: 'span 4' }}>
               <h2 className="heading-serif" style={{ fontSize: '2.5rem', letterSpacing: '0.1em', fontWeight: 500, color: '#fff', marginBottom: '1.5rem', whiteSpace: 'nowrap' }}>     La Marine RESIDENCE</h2>
               <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)', lineHeight: 2 }}>
                  An architectural landmark <br /> in the heart of the forest.
               </p>
            </div>

            {/* Column 2: Location */}
            <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
               <span style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.4em', color: 'var(--accent)', marginBottom: '0.75rem' }}>(LOCATION)</span>
               <p style={{ fontSize: '0.9rem', fontWeight: 300, lineHeight: 2, color: 'rgba(255,255,255,0.7)' }}>
                  Cala Aurelia, <br />
                  Liguria, Italy, 19032
               </p>
            </div>

            {/* Column 3: Contact */}
            <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textAlign: 'right' }}>
               <span style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.4em', color: 'var(--accent)', marginBottom: '0.75rem' }}>(CONTACT)</span>
               <a href="mailto:INQUIRIES@     La Marine.COM" className="heading-serif" style={{ fontSize: '1.2rem', fontStyle: 'italic', fontWeight: 300, color: '#fff', marginBottom: '0.5rem', display: 'block' }}>
                  INQUIRIES@     La Marine.COM
               </a>
               <p style={{ fontSize: '0.9rem', fontWeight: 300, color: 'rgba(255,255,255,0.5)' }}>+39 342 988 1241</p>
            </div>

         </div>

         {/* Bottom bar */}
         <div style={{ marginTop: '10rem', paddingTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.2)' }}>
            <p>© {currentYear}      La Marine Residence Portfolio</p>
            <div style={{ display: 'flex', gap: '3rem' }}>
               <span style={{ cursor: 'none !important' }}>Manage Cookies</span>
               <span style={{ cursor: 'none !important' }}>Privacy Policy</span>
            </div>
            <p>Made by <span style={{ color: 'rgba(255,255,255,0.4)' }}>Antigravity Studio</span></p>
         </div>

      </footer>
   );
}
