'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isSelectable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('.property-card') || 
        target.closest('button') ||
        target.closest('a');

      if (isSelectable) {
        setIsHovered(true);
        if (target.closest('.property-card')) {
          setCursorText('VIEW');
        } else {
          setCursorText('');
        }
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: isHovered ? (cursorText ? 100 : 60) : 12,
        height: isHovered ? (cursorText ? 100 : 60) : 12,
        borderRadius: '50%',
        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 1)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: isHovered ? 'blur(10px)' : 'none',
        WebkitBackdropFilter: isHovered ? 'blur(10px)' : 'none',
        pointerEvents: 'none',
        zIndex: 99999,
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mixBlendMode: 'difference'
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 100 }}
    >
      <AnimatePresence>
        {cursorText && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{ 
              fontSize: '0.6rem', 
              letterSpacing: '0.25em', 
              color: '#fff', 
              fontWeight: 500 
            }}
          >
            {cursorText}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Helper import for AnimatePresence
import { AnimatePresence } from 'framer-motion';
