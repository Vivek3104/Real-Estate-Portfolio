'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function SectionContact() {
   return (
      <section style={{ minHeight: '100vh', background: 'var(--bg-deep)', display: 'flex', flexDirection: 'row', alignItems: 'stretch', position: 'relative', overflow: 'hidden' }}>

         {/* Left 50%: Moody exterior Photo */}
         <div style={{ width: '50%', position: 'relative', overflow: 'hidden' }}>
            <Image
               src="/vision_section_night_living_room_1776060877223.png"
               alt="Glass House"
               fill
               className="object-cover grayscale brightness-50"
            />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(13, 31, 26, 0.1)' }} />
         </div>

         {/* Right 50%: Panel with Lead Form */}
         <div style={{ width: '50%', background: 'var(--bg-surface)', padding: '6rem 8vw', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ maxWidth: '28rem' }}>
               <span className="eyebrow" style={{ display: 'block', marginBottom: '2rem', opacity: 0.4 }}> (INQUIRY) </span>
               <h2 className="heading-serif" style={{ fontSize: '3.5rem', lineHeight: 0.9, marginBottom: '3rem' }}>
                  ENVISION YOUR<br />
                  <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--accent)', paddingLeft: '3rem' }}>LIFE AT      La Marine</span>
               </h2>

               <form style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                  <div style={{ position: 'relative' }}>
                     <input
                        type="text"
                        placeholder="NAME"
                        style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)', padding: '1rem 0', fontSize: '0.7rem', color: '#fff', letterSpacing: '0.3rem', fontWeight: 300, cursor: 'none !important', outline: 'none' }}
                     />
                  </div>
                  <div style={{ position: 'relative' }}>
                     <input
                        type="email"
                        placeholder="EMAIL"
                        style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)', padding: '1rem 0', fontSize: '0.7rem', color: '#fff', letterSpacing: '0.3rem', fontWeight: 300, cursor: 'none !important', outline: 'none' }}
                     />
                  </div>
                  <div style={{ position: 'relative' }}>
                     <input
                        type="tel"
                        placeholder="PHONE"
                        style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)', padding: '1rem 0', fontSize: '0.7rem', color: '#fff', letterSpacing: '0.3rem', fontWeight: 300, cursor: 'none !important', outline: 'none' }}
                     />
                  </div>

                  <div style={{ paddingTop: '1.5rem' }}>
                     <button className="button-premium" style={{ width: '100%' }}>
                        Request Brochure
                     </button>
                     <p style={{ marginTop: '2rem', fontSize: '0.55rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.2)', textAlign: 'center', lineHeight: 2 }}>
                        By submitting, you agree to our privacy policy and consent to be contacted <br /> regarding the      La Marine Residence portfolio.
                     </p>
                  </div>
               </form>
            </div>
         </div>

      </section>
   );
}
