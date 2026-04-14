'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import ProjectModal from './ProjectModal';

const properties = [
  { id: 1, title: 'ONYX VILLA', location: 'Atacama, CL', price: '$4,250,000', sqm: '450m²', image: '/images/villa_1.png' },
  { id: 2, title: 'THE MONOLITH', location: 'Shibuya, JP', price: '$8,900,000', sqm: '320m²', image: '/images/penthouse.png' },
  { id: 3, title: 'LUMEN HOUSE', location: 'Geiranger, NO', price: '$3,100,000', sqm: '280m²', image: '/images/timber.png' }
];

const PropertyCard = ({ prop, index, onClick }: { prop: typeof properties[0], index: number, onClick: () => void }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="property-card"
    >
      <div style={{ 
        position: 'relative', 
        aspectRatio: '4/5', 
        overflow: 'hidden',
        borderRadius: '2px',
        marginBottom: '2rem',
        background: '#111'
      }}>
        <Image 
          src={prop.image} 
          alt={prop.title}
          fill
          style={{ objectFit: 'cover', transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)' }}
          className="card-image-content"
        />
        <div style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          padding: '0.6rem 1.25rem',
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255,255,255,0.1)',
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          fontWeight: 400
        }}>
          {prop.price}
        </div>
      </div>
      
      <div style={{ padding: '0 0.5rem' }}>
        <span className="eyebrow">{prop.location}</span>
        <h4 style={{ 
          fontSize: '1.75rem', 
          fontWeight: 300, 
          letterSpacing: '0.05em', 
          margin: '0.75rem 0',
          transition: 'transform 0.4s ease'
        }}>
          {prop.title}
        </h4>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: '1.5rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid rgba(255,255,255,0.05)'
        }}>
          <span className="text-subtle">{prop.sqm}</span>
          <div style={{ width: '40px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
        </div>
      </div>

      <style jsx>{`
        .property-card:hover .card-image-content {
          transform: scale(1.08);
        }
        .property-card:hover h4 {
          transform: translateX(10px);
        }
      `}</style>
    </motion.div>
  );
};

export default function PropertyGrid() {
  const [selectedProject, setSelectedProject] = useState<typeof properties[0] | null>(null);

  return (
    <section id="collection" className="full-bleed" style={{ background: 'var(--bg-deep)' }}>
      <div className="container">
        <div style={{ marginBottom: '6rem' }}>
          <span className="eyebrow">The Signature Collection</span>
          <h3 className="display-title" style={{ marginTop: '1.5rem' }}>Available residences.</h3>
        </div>

        <div className="container-grid">
          {properties.map((prop, i) => (
            <PropertyCard 
              key={prop.id} 
              prop={prop} 
              index={i} 
              onClick={() => setSelectedProject(prop)}
            />
          ))}
        </div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}
