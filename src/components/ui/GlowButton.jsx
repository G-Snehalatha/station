import { motion } from 'framer-motion';

const VARIANTS = {
  cyan: {
    border: '1px solid #00F5FF',
    color: '#00F5FF',
    boxShadow: '0 0 30px rgba(0,245,255,0.25), inset 0 0 20px rgba(0,245,255,0.04)',
    hoverBoxShadow: '0 0 60px rgba(0,245,255,0.5), inset 0 0 30px rgba(0,245,255,0.08)',
    hoverBg: 'rgba(0,245,255,0.08)',
  },
  purple: {
    border: '1px solid #7B2FF7',
    color: '#7B2FF7',
    boxShadow: '0 0 30px rgba(123,47,247,0.25), inset 0 0 20px rgba(123,47,247,0.04)',
    hoverBoxShadow: '0 0 60px rgba(123,47,247,0.5), inset 0 0 30px rgba(123,47,247,0.08)',
    hoverBg: 'rgba(123,47,247,0.08)',
  },
  pink: {
    border: '1px solid #FF4D9D',
    color: '#FF4D9D',
    boxShadow: '0 0 30px rgba(255,77,157,0.2), inset 0 0 20px rgba(255,77,157,0.03)',
    hoverBoxShadow: '0 0 60px rgba(255,77,157,0.5), inset 0 0 30px rgba(255,77,157,0.08)',
    hoverBg: 'rgba(255,77,157,0.08)',
  },
};

export default function GlowButton({ children, variant = 'cyan', onClick, className = '', icon }) {
  const styles = VARIANTS[variant];

  return (
    <motion.button
      onClick={onClick}
      className={`relative overflow-hidden font-orbitron text-[12px] font-bold tracking-[4px] px-[52px] py-[16px] rounded cursor-none uppercase flex items-center gap-3 ${className}`}
      style={{
        background: 'transparent',
        border: styles.border,
        color: styles.color,
        boxShadow: styles.boxShadow,
      }}
      whileHover={{
        y: -2,
        backgroundColor: styles.hoverBg,
        boxShadow: styles.hoverBoxShadow,
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Rotating shine */}
      <span
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] pointer-events-none animate-rotateb"
        style={{
          background: 'conic-gradient(transparent, rgba(255,255,255,0.05), transparent)',
        }}
      />
      <span className="relative z-10 flex items-center gap-3">
        {children}
        {icon && (
          <motion.span
            className="text-base"
            whileHover={{ x: 4 }}
            transition={{ duration: 0.3 }}
          >
            {icon}
          </motion.span>
        )}
      </span>
    </motion.button>
  );
}
