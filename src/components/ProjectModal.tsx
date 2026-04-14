'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Shield, Zap, Wind } from 'lucide-react';
import Image from 'next/image';

interface ProjectModalProps {
  project: {
    id: number;
    title: string;
    location: string;
    price: string;
    sqm: string;
    image: string;
  } | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 5, 5, 0.95)',
          backdropFilter: 'blur(20px)',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'center',
          overflowY: 'auto',
          padding: '5vh 5vw'
        }}
      >
        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 50, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          style={{
            width: '100%',
            maxWidth: '1200px',
            background: '#0a0a0a',
            border: '1px solid #222',
            position: 'relative',
            height: 'fit-content'
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '2rem',
              right: '2rem',
              zIndex: 10,
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '50%',
              padding: '1rem',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            <X size={24} />
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr' }}>
            {/* Gallery Side */}
            <div style={{ padding: '3rem' }}>
              <div style={{ position: 'relative', width: '100%', aspectRatio: '16/10', marginBottom: '2rem' }}>
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  style={{ objectFit: 'cover' }} 
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', background: '#111' }} />
                <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', background: '#111' }} />
              </div>
            </div>

            {/* Info Side */}
            <div style={{ padding: '6rem 4rem', borderLeft: '1px solid #222' }}>
              <div className="text-subtle" style={{ marginBottom: '1rem' }}>RESIDENCE / {project.id}</div>
              <h2 style={{ fontSize: '3.5rem', fontWeight: 300, marginBottom: '2rem' }}>{project.title}</h2>
              <div style={{ display: 'flex', gap: '3rem', marginBottom: '4rem' }}>
                <div>
                  <div className="text-subtle">Location</div>
                  <div style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>{project.location}</div>
                </div>
                <div>
                  <div className="text-subtle">Floor Area</div>
                  <div style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>{project.sqm}</div>
                </div>
              </div>

              <p style={{ color: '#888', lineHeight: 2, fontSize: '1.1rem', marginBottom: '4rem' }}>
                A sanctuary of light and silence. This residence features custom-cast concrete structures 
                seamlessly integrated with high-performance thermal glass. Designed for those who 
                seek absolute architectural purity without compromising on technological sophistication.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '5rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Shield size={20} className="text-white/20" />
                    <span style={{ fontSize: '0.8rem' }}>Encrypted Security</span>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Zap size={20} className="text-white/20" />
                    <span style={{ fontSize: '0.8rem' }}>Solar Integration</span>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Wind size={20} className="text-white/20" />
                    <span style={{ fontSize: '0.8rem' }}>Air Purification</span>
                  </div>
              </div>

              <button className="button-premium" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                Request Full Portfolio
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
