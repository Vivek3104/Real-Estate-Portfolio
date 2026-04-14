'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, Mail, Phone, MapPin } from 'lucide-react';

export default function InquiryPanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 100,
          background: '#FFFFFF',
          color: '#000000',
          border: 'none',
          padding: '1rem 2rem',
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}
      >
        Inquire Now
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.8)',
                backdropFilter: 'blur(10px)',
                zIndex: 101
              }}
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                width: '450px',
                height: '100vh',
                background: '#050505',
                zIndex: 102,
                padding: '4rem 3rem',
                borderLeft: '1px solid #222',
                overflowY: 'auto'
              }}
            >
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', marginBottom: '3rem' }}
              >
                <X size={24} />
              </button>

              <h2 style={{ fontSize: '2.5rem', fontWeight: 300, marginBottom: '1rem' }}>Get in touch.</h2>
              <p className="text-subtle" style={{ marginBottom: '3rem' }}>
                Schedule a private viewing or request our detailed architectural portfolio.
              </p>

              <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div className="input-group">
                  <label className="text-subtle">Full Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>
                <div className="input-group">
                  <label className="text-subtle">Email Address</label>
                  <input type="email" placeholder="john@example.com" />
                </div>
                <div className="input-group">
                  <label className="text-subtle">Interested in</label>
                  <select>
                    <option>Onyx Villa</option>
                    <option>The Monolith</option>
                    <option>Lumen House</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="text-subtle">Message</label>
                  <textarea rows={4} placeholder="I am interested in..." />
                </div>
                
                <button className="button-premium" style={{ width: '100%', marginTop: '1rem' }}>
                  Send Inquiry
                </button>
              </form>

              <div style={{ marginTop: '5rem', borderTop: '1px solid #222', paddingTop: '3rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <Mail size={16} className="text-subtle" />
                  <span style={{ fontSize: '0.8rem' }}>concierge@antigravity.studio</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <Phone size={16} className="text-subtle" />
                  <span style={{ fontSize: '0.8rem' }}>+1 (800) ARCH-STUDIO</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <MapPin size={16} className="text-subtle" />
                  <span style={{ fontSize: '0.8rem' }}>7th Ave, New York, NY</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx>{`
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        input, select, textarea {
          background: #111;
          border: 1px solid #222;
          padding: 1rem;
          color: #fff;
          font-family: inherit;
          font-size: 0.9rem;
          outline: none;
        }
        input:focus, select:focus, textarea:focus {
          border-color: #555;
        }
      `}</style>
    </>
  );
}
