import { useLoader } from '../../hooks/useLoader';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const { pct, statusMsg, done } = useLoader();

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[50000] flex flex-col items-center justify-center"
          style={{ background: '#050816' }}
          exit={{ opacity: 0, visibility: 'hidden' }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          {/* Spinner */}
          <div className="relative w-[100px] h-[100px]">
            <div
              className="absolute inset-0 rounded-full animate-spin"
              style={{
                border: '2px solid transparent',
                borderTopColor: '#00F5FF',
                borderRightColor: '#7B2FF7',
                boxShadow: '0 0 30px rgba(0,245,255,0.3)',
                animationDuration: '1s',
              }}
            />
            <div
              className="absolute inset-[8px] rounded-full animate-spin"
              style={{
                border: '2px solid transparent',
                borderBottomColor: '#FF4D9D',
                animationDuration: '1.6s',
                animationDirection: 'reverse',
              }}
            />
          </div>

          <div className="mt-6 font-orbitron text-[10px] tracking-[5px] text-cyan animate-pulse2">
            Initializing System
          </div>

          <div
            className="font-orbitron text-[42px] font-black text-white mt-2"
            style={{ textShadow: '0 0 30px rgba(0,245,255,0.6)' }}
          >
            {pct}%
          </div>

          <div className="mt-5 w-[200px] h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-75 ease-linear"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, #00F5FF, #7B2FF7)',
                boxShadow: '0 0 10px #00F5FF',
              }}
            />
          </div>

          <div className="mt-4 text-[11px] text-white/35 tracking-[2px] font-exo text-center min-w-[260px]">
            {statusMsg}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
