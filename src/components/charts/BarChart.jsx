import { useState, useEffect } from 'react';
import { STATIONS } from '../../data/stationData';

const MIN = 138;
const MAX = 162;
const RANGE = MAX - MIN;

export default function BarChart() {
  const [heights, setHeights] = useState(STATIONS.map(() => 0));

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeights(STATIONS.map((s) => ((s.v - MIN) / RANGE) * 100));
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="flex items-end gap-2 px-2 my-6 mb-10"
      style={{ height: '160px' }}
    >
      {STATIONS.map((s, i) => (
        <div
          key={s.id}
          className="flex-1 flex flex-col items-center gap-[6px]"
          style={{ height: '100%' }}
        >
          <div
            className="w-full rounded-t-sm cursor-pointer relative transition-all duration-700 bar-tooltip"
            style={{
              height: `${Math.max(heights[i], 4)}%`,
              background: 'linear-gradient(180deg, #00F5FF, #7B2FF7)',
              boxShadow: '0 0 10px rgba(0,245,255,0.3)',
              minHeight: '4px',
            }}
            data-tip={`${s.id}: ${s.v}`}
          />
          <div
            className="font-orbitron text-[9px] text-white/50"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {s.id}
          </div>
          <div className="font-orbitron text-[9px] text-white/40">{s.v}</div>
        </div>
      ))}
    </div>
  );
}
