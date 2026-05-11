import { motion } from 'framer-motion';
import { MERGE_LEVELS } from '../../data/stationData';

export default function MergeSortViz() {
  return (
    <div className="mb-10">
      {MERGE_LEVELS.map((level, li) => {
        const isFinal = li === MERGE_LEVELS.length - 1;
        return (
          <div key={li} className="mb-6 relative">
            <div className="text-[10px] tracking-[2px] text-white/30 mb-2 font-exo">
              {level.label}
            </div>

            <div className="flex justify-center gap-3 flex-wrap mb-4 relative">
              {level.groups.map((group, gi) => (
                <motion.div
                  key={gi}
                  className="font-orbitron text-[10px] font-bold px-3 py-[6px] rounded tracking-[1px]"
                  style={
                    isFinal
                      ? {
                          background: 'rgba(0,255,136,0.08)',
                          border: '1px solid rgba(0,255,136,0.3)',
                          color: '#00FF88',
                        }
                      : {
                          background: 'rgba(0,245,255,0.06)',
                          border: '1px solid rgba(0,245,255,0.2)',
                          color: 'rgba(255,255,255,0.7)',
                        }
                  }
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: gi * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {group}
                </motion.div>
              ))}
            </div>

            {!isFinal && (
              <div className="text-center text-[14px]" style={{ color: 'rgba(0,245,255,0.3)' }}>
                ▼
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
