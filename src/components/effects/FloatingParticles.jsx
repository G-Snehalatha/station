import { useEffect, useRef } from 'react';
import { PARTICLE_COLORS } from '../../data/stationData';

export default function FloatingParticles() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles = [];
    for (let i = 0; i < 60; i++) {
      const el = document.createElement('div');
      const sz = Math.random() * 3 + 1;
      const col = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
      const duration = Math.random() * 12 + 8;
      const delay = Math.random() * 8;

      el.style.cssText = `
        position: absolute;
        border-radius: 50%;
        width: ${sz}px;
        height: ${sz}px;
        background: ${col};
        left: ${Math.random() * 100}%;
        animation: pfloat ${duration}s ${delay}s linear infinite;
        box-shadow: 0 0 ${sz * 3}px ${col};
        pointer-events: none;
      `;
      container.appendChild(el);
      particles.push(el);
    }

    return () => {
      particles.forEach((p) => p.remove());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
    />
  );
}
