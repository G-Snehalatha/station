import { motion } from 'framer-motion';
import FloatingParticles from '../effects/FloatingParticles';
import GlowButton from '../ui/GlowButton';

function scrollToSection(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-[2] min-h-screen flex items-center justify-center overflow-hidden"
      style={{ padding: '100px 48px 80px' }}
    >
      <FloatingParticles />

      <motion.div
        className="relative z-[2] text-center max-w-[860px]"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
      >
        {/* Level Badge */}
        <motion.div
          className="inline-flex items-center gap-[10px] px-7 py-2 rounded-[30px] mb-7 font-orbitron text-[11px] tracking-[5px] text-cyan animate-badgep"
          style={{
            border: '1px solid rgba(0,245,255,0.5)',
            background: 'rgba(0,245,255,0.04)',
            textShadow: '0 0 10px #00F5FF',
            boxShadow: '0 0 30px rgba(0,245,255,0.15), inset 0 0 20px rgba(0,245,255,0.04)',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <span
            className="w-[7px] h-[7px] bg-cyan rounded-full animate-blink"
            style={{ boxShadow: '0 0 6px #00F5FF' }}
          />
          LEVEL 1 — ACTIVE
          <span
            className="w-[7px] h-[7px] bg-cyan rounded-full animate-blink"
            style={{ boxShadow: '0 0 6px #00F5FF' }}
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-orbitron font-black leading-[1.12] mb-[18px] text-gradient-hero"
          style={{
            fontSize: 'clamp(24px, 4.5vw, 58px)',
            filter: 'drop-shadow(0 0 30px rgba(0,245,255,0.25))',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          Station Ordering &amp;<br />Disorder Analysis
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-exo text-[13px] text-white/45 tracking-[4px] uppercase mb-[10px] animate-flk"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Emergency synchronization recovery initiated...
        </motion.p>

        <motion.p
          className="text-[16px] text-white/60 max-w-[560px] mx-auto mb-9 leading-[1.7]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          The outer control ring has suffered a critical synchronization failure.
          Station registry corrupted. Restoring optimal activation sequence.
        </motion.p>

        {/* Group Badge */}
        <motion.div
          className="inline-block font-orbitron text-[12px] tracking-[5px] px-9 py-[10px] text-white mb-12 rounded"
          style={{
            background: 'linear-gradient(135deg, rgba(123,47,247,0.25), rgba(0,245,255,0.08))',
            border: '1px solid rgba(123,47,247,0.5)',
            boxShadow: '0 0 30px rgba(123,47,247,0.3), inset 0 0 20px rgba(123,47,247,0.05)',
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          ⬡ GROUP NO: 31 ⬡
        </motion.div>

        <br />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <GlowButton
            variant="cyan"
            onClick={() => scrollToSection('#problem')}
            icon="→"
          >
            INITIALIZE MISSION
          </GlowButton>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="text-[10px] tracking-[3px] text-white/30 uppercase">Scroll</div>
        <div
          className="w-6 h-[38px] flex justify-center pt-[6px] rounded-[12px]"
          style={{ border: '1px solid rgba(255,255,255,0.2)' }}
        >
          <div
            className="w-[3px] h-[7px] rounded-sm animate-scrollWheel"
            style={{ background: '#00F5FF', boxShadow: '0 0 6px #00F5FF' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
