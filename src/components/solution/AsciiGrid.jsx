import { motion } from 'framer-motion';
import { STATIONS, ASCII_CALC } from '../../data/stationData';

export default function AsciiGrid() {
  return (
    <div
      className="grid gap-3 mb-10"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}
    >
      {STATIONS.map((s, i) => (
        <motion.div
          key={s.id}
          className="p-4 rounded-lg text-center transition-all duration-300 cursor-none"
          style={{
            background: 'rgba(0,245,255,0.03)',
            border: '1px solid rgba(0,245,255,0.1)',
            animationDelay: `${i * 0.06}s`,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          whileHover={{
            background: 'rgba(0,245,255,0.08)',
            borderColor: 'rgba(0,245,255,0.35)',
            y: -4,
            boxShadow: '0 8px 30px rgba(0,245,255,0.15)',
          }}
        >
          <div className="font-orbitron text-[18px] font-black text-white mb-2">
            {s.id}
          </div>
          <div className="text-[11px] text-white/40 mb-[6px] font-exo">
            {ASCII_CALC[s.id]}
          </div>
          <div
            className="font-orbitron text-[22px] font-black text-cyan"
            style={{ textShadow: '0 0 15px rgba(0,245,255,0.5)' }}
          >
            {s.v}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
