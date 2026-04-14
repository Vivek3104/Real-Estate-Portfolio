'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const rooms = [
  { id: 'living', name: 'Main Gallery', x: 50, y: 50, w: 200, h: 150, info: 'A double-height living space with views of the infinity pool.' },
  { id: 'kitchen', name: 'Culinarium', x: 260, y: 50, w: 100, h: 100, info: 'Equipped with hospital-grade ventilation and Gaggenau appliances.' },
  { id: 'bedroom', name: 'Master Sanctum', x: 50, y: 210, w: 120, h: 140, info: 'Floor-to-ceiling smart glass with sunrise orientation.' },
  { id: 'terrace', name: 'Zen Terrace', x: 180, y: 210, w: 180, h: 140, info: 'Open-air meditation space with integrated environmental controls.' }
];

export default function FloorPlanViewer() {
  const [activeRoom, setActiveRoom] = useState<typeof rooms[0] | null>(null);

  return (
    <section id="anatomy" className="full-bleed" style={{ background: 'var(--bg-deep)', borderTop: '1px solid var(--bg-elevated)' }}>
      <div className="container">
        <div style={{ textAlign: 'left', marginBottom: '8rem' }}>
          <span className="eyebrow">Blueprint Exploration</span>
          <h3 className="display-title" style={{ marginTop: '1.5rem', color: '#fff' }}>Surgical Plan.</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '8vw', alignItems: 'center' }}>
          <div style={{
            position: 'relative',
            background: 'var(--bg-surface)',
            padding: '5rem',
            border: '1px solid var(--bg-elevated)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.5)'
          }}>
            <svg viewBox="0 0 420 400" style={{ width: '100%', height: 'auto' }}>
              {/* Main structural grid */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="420" height="400" fill="url(#grid)" />

              {/* Blueprint Rooms */}
              {rooms.map((room) => (
                <g key={room.id} onMouseEnter={() => setActiveRoom(room)}>
                  <motion.rect
                    x={room.x}
                    y={room.y}
                    width={room.w}
                    height={room.h}
                    fill="transparent"
                    stroke={activeRoom?.id === room.id ? '#fff' : '#333'}
                    strokeWidth="1.5"
                    animate={{
                      strokeOpacity: activeRoom?.id === room.id ? 1 : 0.4,
                      fill: activeRoom?.id === room.id ? 'rgba(255,255,255,0.08)' : 'transparent'
                    }}
                    style={{ cursor: 'pointer' }}
                  />
                  {/* Decorative internal lines */}
                  <line x1={room.x + 10} y1={room.y} x2={room.x + 10} y2={room.y + room.h} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                </g>
              ))}

              {/* Exterior Walls */}
              <rect x="30" y="30" width="360" height="340" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" strokeDasharray="5,5" />
            </svg>
          </div>

          <div>
            <div style={{ height: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {activeRoom ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={activeRoom.id}
                >
                  <div className="eyebrow" style={{ color: 'var(--text-dim)', marginBottom: '1.5rem' }}>Zone / {activeRoom.id.toUpperCase()}</div>
                  <h4 style={{ fontSize: '2.5rem', fontWeight: 300, marginBottom: '2rem', color: '#fff' }}>{activeRoom.name}</h4>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 2.2, fontSize: '1.05rem', fontWeight: 300 }}>{activeRoom.info}</p>

                  <div style={{ marginTop: '3.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                    <div>
                      <div className="eyebrow" style={{ fontSize: '0.55rem', color: 'var(--text-dim)' }}>Climate Control</div>
                      <div style={{ fontSize: '0.9rem', color: '#fff', marginTop: '0.5rem' }}>Adaptive AI</div>
                    </div>
                    <div>
                      <div className="eyebrow" style={{ fontSize: '0.55rem', color: 'var(--text-dim)' }}>Lighting System</div>
                      <div style={{ fontSize: '0.9rem', color: '#fff', marginTop: '0.5rem' }}>Circadian</div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div style={{ color: 'var(--text-dim)', fontStyle: 'italic', letterSpacing: '0.1em' }}>Hover over a structural zone to analyze...</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
