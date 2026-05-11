import { useState, useEffect, useRef } from 'react';
import { TERMINAL_LINES } from '../../data/stationData';

export default function TerminalLog({ active }) {
  const [lines, setLines] = useState([]);
  const boxRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!active) return;
    indexRef.current = 0;

    const push = () => {
      if (indexRef.current >= TERMINAL_LINES.length) return;
      const line = TERMINAL_LINES[indexRef.current++];
      setLines((prev) => [...prev, line]);
      setTimeout(push, 220);
    };

    const timer = setTimeout(push, 300);
    return () => clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    if (boxRef.current) {
      boxRef.current.scrollTop = boxRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div
      ref={boxRef}
      className="px-6 py-5 rounded-lg font-mono text-[13px] leading-[1.8] mb-8 overflow-y-auto"
      style={{
        background: 'rgba(0,0,0,0.6)',
        border: '1px solid rgba(0,245,255,0.1)',
        maxHeight: '200px',
      }}
    >
      {lines.map((line, i) => (
        <div key={i} className="flex gap-[10px] animate-fadeIn">
          <span
            className={
              line.t === 'prompt'
                ? 'text-cyan flex-shrink-0'
                : line.t === 'err'
                ? 'text-pink flex-shrink-0'
                : 'text-green flex-shrink-0'
            }
          >
            {line.p}
          </span>
          <span className="text-white/70">{line.c}</span>
        </div>
      ))}
    </div>
  );
}
