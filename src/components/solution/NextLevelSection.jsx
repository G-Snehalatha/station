import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import MatrixCanvas from '../effects/MatrixCanvas';
import GlitchOverlay from '../transitions/GlitchOverlay';
import { useMatrixRain } from '../../hooks/useMatrixRain';

export default function NextLevelSection() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const { start, stop } = useMatrixRain();
  const [matrixActive, setMatrixActive] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);

  const handleNextLevel = () => {
    setMatrixActive(true);
    start(canvasRef.current);
    setGlitchActive(true);

    setTimeout(() => {
      stop();
      setMatrixActive(false);
      setGlitchActive(false);
      navigate('/level-2');
    }, 3200);
  };

  return (
    <>
      <MatrixCanvas ref={canvasRef} active={matrixActive} />
      <GlitchOverlay active={glitchActive} />

      <section
        id="nextLevel"
        className="relative z-[2] text-center overflow-hidden px-12 py-[100px] md:px-5"
      >
        {/* Top separator line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, #00F5FF, #7B2FF7, transparent)',
          }}
        />

        <SectionHeader tag="// MISSION COMPLETE" title="Ready for Level 2?" />

        <p className="text-[15px] text-white/40 max-w-[500px] mx-auto mb-12 leading-[1.7]">
          Use the final sorted station order as the station layout reference for the dependency matrix
          in Level 2. Synchronization confirmed — advancing to next challenge.
        </p>

        <motion.button
          onClick={handleNextLevel}
          className="relative inline-flex items-center gap-4 font-orbitron text-[16px] font-black tracking-[5px] px-[72px] py-[22px] cursor-none text-white overflow-hidden uppercase rounded animate-nextPulse next-btn-sweep"
          style={{
            background: 'transparent',
            border: '1px solid #00F5FF',
            boxShadow: '0 0 40px rgba(0,245,255,0.3), inset 0 0 30px rgba(0,245,255,0.04)',
          }}
          whileHover={{
            y: -4,
            backgroundColor: 'rgba(0,245,255,0.06)',
            boxShadow: '0 0 100px rgba(0,245,255,0.7), inset 0 0 50px rgba(0,245,255,0.1)',
          }}
          transition={{ duration: 0.3 }}
        >
          NEXT LEVEL
          <span className="text-[22px] animate-arrBounce">→</span>
        </motion.button>
      </section>
    </>
  );
}
