'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';

interface BuildingCanvasProps {
  frameCount: number;
  stageHeight?: string;
}

const NARRATIVE = [
  { text: "Engineered to endure.", side: 'left', range: [0, 0.45] },
  { text: "Precision in every line.", side: 'right', range: [0.55, 1.0] },
];

function ScrollyText({ text, side, range, progress }: { text: string, side: 'left' | 'right', range: number[], progress: any }) {
  const isFirst = range[0] === 0;
  const isLast = range[1] === 1;
  
  const opacity = useTransform(
    progress, 
    [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], 
    isFirst 
      ? [1, 1, 1, 0] 
      : isLast 
        ? [0, 1, 1, 1] 
        : [0, 1, 1, 0]
  );
  
  const y = useTransform(
    progress, 
    [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], 
    isFirst 
      ? [0, 0, 0, -20] 
      : isLast 
        ? [20, 0, 0, 0] 
        : [20, 0, 0, -20]
  );

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: '50%',
        [side]: '8vw',
        transform: 'translateY(-50%)',
        opacity,
        y,
        pointerEvents: 'none',
        zIndex: 20
      }}
    >
      <span className="eyebrow" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '1rem', display: 'block' }}>(THE ARCHITECTURE)</span>
      <h2 className="heading-serif uppercase" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', lineHeight: 0.85, letterSpacing: '-0.02em', color: '#fff', maxWidth: '35vw' }}>
        {text.split(' ').slice(0, -1).join(' ')}<br />
        <span style={{ fontStyle: 'italic', fontWeight: 300, opacity: 0.4 }}>{text.split(' ').slice(-1)}</span>
      </h2>
    </motion.div>
  );
}

export default function BuildingCanvas(props: BuildingCanvasProps) {
  const frameCount = props.frameCount;
  const stageHeight = props.stageHeight ?? '600vh';

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 20, restDelta: 0.001 });
  const frameIndex = useTransform(smoothProgress, [0, 1], [0, frameCount - 1]);

  // Use smoothProgress to coordinate with narrative seamlessly
  const canvasX = useTransform(
    smoothProgress,
    [0, 0.45, 0.55, 1],
    ['26vw', '26vw', '-26vw', '-26vw']
  );

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = new Array(frameCount);
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = `/sequence/building_${i}.webp`;
      img.onload = () => {
        loadedCount++;
        loadedImages[i] = img;
        setLoadingProgress(Math.floor((loadedCount / frameCount) * 100));
        if (loadedCount === frameCount) {
          setImages([...loadedImages]);
          setIsLoaded(true);
        }
      };
    }
  }, [frameCount]);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const idx = Math.min(Math.max(Math.round(frameIndex.get()), 0), frameCount - 1);
      const img = images[idx];
      if (!img) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cAspect = canvas.width / canvas.height;
      const iAspect = img.width / img.height;
      let dw: number, dh: number;
      if (cAspect > iAspect) { dh = canvas.height; dw = dh * iAspect; }
      else { dw = canvas.width; dh = dw / iAspect; }

      const scale = 0.5;
      dw *= scale;
      dh *= scale;

      ctx.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) * 0.65, dw, dh);
    };

    const unsub = frameIndex.on('change', render);
    render();

    const onResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      render();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    onResize();

    return () => { unsub(); ro.disconnect(); };
  }, [isLoaded, images, frameIndex, frameCount]);

  return (
    <div ref={containerRef} style={{ position: 'relative', height: stageHeight }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', background: '#000000' }}>

        {/* Loading Overlay */}
        <AnimatePresence>
          {!isLoaded && (
            <motion.div
              exit={{ opacity: 0 }}
              style={{
                position: 'absolute', inset: 0, zIndex: 100,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                background: '#000000',
              }}
            >
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '1.5rem' }}>
                Assembling Blueprint · {loadingProgress}%
              </p>
              <div style={{ width: '160px', height: '1px', background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', background: '#fff', transformOrigin: 'left', scaleX: loadingProgress / 100 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Narrative Text Revealer */}
        {NARRATIVE.map((item, i) => (
          <ScrollyText key={i} text={item.text} side={item.side as any} range={item.range} progress={smoothProgress} />
        ))}

        {/* The 3D Canvas */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            mixBlendMode: 'lighten',
            x: canvasX,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
        </motion.div>

        {/* Global Progress Line indicator */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'rgba(255,255,255,0.02)', zIndex: 15 }}>
          <motion.div
            style={{ height: '100%', background: '#fff', scaleX: scrollYProgress, transformOrigin: 'left', opacity: 0.15 }}
          />
        </div>
      </div>
    </div>
  );
}