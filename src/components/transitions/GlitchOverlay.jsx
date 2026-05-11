import { motion, AnimatePresence } from 'framer-motion';

export default function GlitchOverlay({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center"
          style={{
            background: '#050816',
            zIndex: 90000,
            pointerEvents: active ? 'all' : 'none',
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 0.3, 1, 1, 1],
          }}
          transition={{
            duration: 2.4,
            times: [0, 0.1, 0.15, 0.2, 0.8, 1],
            ease: 'easeInOut',
          }}
        >
          <div
            className="font-orbitron text-[28px] font-black tracking-[8px] animate-glitchTxt"
            style={{ color: '#00F5FF' }}
          >
            ACCESSING LEVEL 2
          </div>

          <div className="w-[300px] h-[3px] bg-white/10 rounded mt-6 overflow-hidden">
            <div
              className="h-full animate-loadbar"
              style={{
                background: 'linear-gradient(90deg, #00F5FF, #7B2FF7, #FF4D9D)',
              }}
            />
          </div>

          <div className="mt-4 text-[12px] tracking-[4px] text-white/40 font-exo animate-statusFlk">
            SYNCHRONIZING SYSTEMS...
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
