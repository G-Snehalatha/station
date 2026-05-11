import { useState, useEffect } from 'react';
import { SORTED } from '../../data/stationData';

const MIN = 138;
const MAX = 162;
const RANGE = MAX - MIN;

export default function StatBars() {
  const [widths, setWidths] = useState(SORTED.map(() => 0));

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidths(SORTED.map((s) => Math.round(((s.v - MIN) / RANGE) * 100)));
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mb-10">
      {SORTED.map((s, i) => (
        <div key={s.id} className="flex items-center gap-3 mb-3 text-[13px]">
          <div className="font-orbitron text-[10px] text-white/50 w-10 text-right flex-shrink-0">
            {s.id}
          </div>
          <div
            className="flex-1 h-[6px] rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: `${widths[i]}%`,
                background: 'linear-gradient(90deg, #7B2FF7, #00F5FF)',
                boxShadow: '0 0 8px #00F5FF',
              }}
            />
          </div>
          <div className="font-orbitron text-[11px] text-cyan w-8 flex-shrink-0">
            {s.v}
          </div>
        </div>
      ))}
    </div>
  );
}
