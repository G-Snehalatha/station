import { motion } from 'framer-motion';
import { STATIONS, SORTED } from '../../data/stationData';

function SortChip({ s, variant }) {
  const isOrig = variant === 'orig';
  return (
    <motion.div
      className="flex flex-col items-center gap-1 px-4 py-[10px] rounded-md min-w-[64px] transition-all duration-300"
      style={
        isOrig
          ? {
              background: 'rgba(123,47,247,0.1)',
              border: '1px solid rgba(123,47,247,0.3)',
            }
          : {
              background: 'rgba(0,255,136,0.08)',
              border: '1px solid rgba(0,255,136,0.3)',
            }
      }
      whileHover={{ y: -2, scale: 1.05 }}
    >
      <div
        className="font-orbitron text-[13px] font-bold"
        style={{ color: isOrig ? '#fff' : '#00FF88' }}
      >
        {s.id}
      </div>
      <div
        className="text-[11px]"
        style={{ color: isOrig ? 'rgba(255,255,255,0.45)' : 'rgba(0,255,136,0.5)' }}
      >
        {s.v}
      </div>
    </motion.div>
  );
}

export default function SortVisualization() {
  return (
    <div className="mb-10">
      <div className="font-orbitron text-[10px] tracking-[3px] text-white/40 mb-4 uppercase">
        Original (corrupted) order:
      </div>
      <div
        className="flex flex-wrap gap-[10px] mb-4 p-5 rounded-lg"
        style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        {STATIONS.map((s) => (
          <SortChip key={s.id} s={s} variant="orig" />
        ))}
      </div>

      <div className="text-center text-[22px] text-white/25 my-2">
        ↓ MERGE SORT APPLIED ↓
      </div>

      <div
        className="font-orbitron text-[10px] tracking-[3px] mt-4 mb-4 uppercase"
        style={{ color: '#00FF88' }}
      >
        Restored ascending order:
      </div>
      <div
        className="flex flex-wrap gap-[10px] p-5 rounded-lg"
        style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        {SORTED.map((s) => (
          <SortChip key={s.id} s={s} variant="sorted" />
        ))}
      </div>
    </div>
  );
}
