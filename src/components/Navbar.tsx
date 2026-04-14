'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';

const MagneticLink = ({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{
        x: springX, y: springY,
        display: 'inline-block',
        fontSize: '0.65rem',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        color: '#fff',
        opacity: 0.8,
        fontWeight: 400,
        fontFamily: 'var(--font-sans)',
        cursor: 'none !important'
      }}
    >
      {children}
    </motion.a>
  );
};

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on('change', v => setScrolled(v > 50));
  }, [scrollY]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '1.5rem 5vw' : '2.5rem 5vw',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {/* Editorial Logo */}
      <a href="#" style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
        <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 400, letterSpacing: '0.1em', color: '#fff', lineHeight: 1, textTransform: 'uppercase' }}>
          La Marine
        </span>
      </a>

      {/* Centered Nav links */}
      <nav style={{ display: 'flex', gap: '3.5rem', alignItems: 'center', marginLeft: 'auto', marginRight: 'auto' }}>
        {[
          { label: 'Lumière Duplex', href: '#residences' },
          { label: 'Crown Penthouse', href: '#residences' },
          { label: 'Aurelia Suites', href: '#residences' },
        ].map(link => (
          <MagneticLink key={link.label} href={link.href}>{link.label}</MagneticLink>
        ))}
      </nav>

      {/* White Pill CTA (Target Exact Style) */}
      <motion.a
        href="#contact"
        whileHover={{ scale: 1.05 }}
        style={{
          background: '#FFFFFF',
          color: '#000000',
          padding: '0.85rem 2.4rem',
          borderRadius: '3rem',
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          fontWeight: 600,
          boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
          border: 'none',
          cursor: 'none !important'
        }}
      >
        Book a Visit
      </motion.a>

    </motion.header>
  );
}
