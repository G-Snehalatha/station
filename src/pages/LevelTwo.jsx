import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CyberGrid from '../components/effects/CyberGrid';
import OrbBackground from '../components/effects/OrbBackground';

const SORTED_ORDER = ['AK', 'QA', 'FM', 'DP', 'RC', 'PE', 'BT', 'CU', 'LM', 'KN', 'SJ', 'VG', 'HX', 'ZF'];

const DEPS = [
  { from: 'AK', to: 'QA', weight: 3 },
  { from: 'QA', to: 'FM', weight: 5 },
  { from: 'FM', to: 'DP', weight: 2 },
  { from: 'DP', to: 'RC', weight: 4 },
  { from: 'RC', to: 'PE', weight: 1 },
  { from: 'PE', to: 'BT', weight: 6 },
  { from: 'BT', to: 'CU', weight: 3 },
  { from: 'CU', to: 'LM', weight: 5 },
  { from: 'LM', to: 'KN', weight: 2 },
  { from: 'KN', to: 'SJ', weight: 4 },
  { from: 'SJ', to: 'VG', weight: 3 },
  { from: 'VG', to: 'HX', weight: 1 },
  { from: 'HX', to: 'ZF', weight: 2 },
  { from: 'AK', to: 'BT', weight: 7 },
  { from: 'FM', to: 'LM', weight: 4 },
];

export default function LevelTwo() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <CyberGrid />
      <OrbBackground />
      <Navbar />

      {/* Hero */}
      <section
        className="relative z-[2] min-h-screen flex items-center justify-center text-center px-12 py-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-[900px]"
        >
          <motion.div
            className="inline-flex items-center gap-[10px] px-7 py-2 rounded-[30px] mb-7 font-orbitron text-[11px] tracking-[5px] mb-8"
            style={{
              border: '1px solid rgba(123,47,247,0.5)',
              background: 'rgba(123,47,247,0.04)',
              color: '#7B2FF7',
              textShadow: '0 0 10px #7B2FF7',
              boxShadow: '0 0 30px rgba(123,47,247,0.15), inset 0 0 20px rgba(123,47,247,0.04)',
            }}
          >
            <span
              className="w-[7px] h-[7px] rounded-full animate-blink"
              style={{ background: '#7B2FF7', boxShadow: '0 0 6px #7B2FF7' }}
            />
            LEVEL 2 — DEPENDENCY MATRIX ANALYSIS
            <span
              className="w-[7px] h-[7px] rounded-full animate-blink"
              style={{ background: '#7B2FF7', boxShadow: '0 0 6px #7B2FF7' }}
            />
          </motion.div>

          <h1
            className="font-orbitron font-black leading-[1.12] mb-5"
            style={{
              fontSize: 'clamp(24px, 4.5vw, 52px)',
              background: 'linear-gradient(135deg, #ffffff 0%, #7B2FF7 40%, #FF4D9D 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 30px rgba(123,47,247,0.25))',
            }}
          >
            Dependency Matrix<br />Analysis
          </h1>

          <p className="text-[16px] text-white/60 max-w-[580px] mx-auto mb-10 leading-[1.7]">
            Using the restored sorted station order from Level 1, analyze the dependency graph between
            stations to identify critical paths and bottlenecks in the synchronization network.
          </p>

          {/* Sorted Order Ribbon */}
          <div
            className="inline-block font-orbitron text-[11px] tracking-[3px] px-8 py-3 rounded mb-12"
            style={{
              background: 'linear-gradient(135deg, rgba(0,245,255,0.1), rgba(123,47,247,0.1))',
              border: '1px solid rgba(0,245,255,0.2)',
              color: '#00F5FF',
            }}
          >
            ✓ SORTED INPUT: {SORTED_ORDER.join(' → ')}
          </div>
        </motion.div>
      </section>

      {/* Dependency Matrix */}
      <section className="relative z-[2] px-12 pb-20 md:px-5">
        <div
          className="text-center mb-12"
        >
          <div className="font-orbitron text-[10px] tracking-[5px] text-purple uppercase mb-3">
            // DEPENDENCY GRAPH
          </div>
          <h2
            className="font-orbitron font-black mb-4"
            style={{
              fontSize: 'clamp(20px, 3vw, 36px)',
              background: 'linear-gradient(90deg, #fff, #7B2FF7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Station Dependency Network
          </h2>
          <div
            className="w-20 h-[2px] mx-auto"
            style={{ background: 'linear-gradient(90deg, #7B2FF7, #FF4D9D)', boxShadow: '0 0 10px #7B2FF7' }}
          />
        </div>

        <div className="max-w-[1100px] mx-auto">
          {/* Station Nodes */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {SORTED_ORDER.map((id, i) => (
              <motion.div
                key={id}
                className="w-16 h-16 rounded-full flex items-center justify-center font-orbitron text-[14px] font-bold text-white cursor-none"
                style={{
                  background: `rgba(123,47,247,${0.08 + i * 0.01})`,
                  border: '1px solid rgba(123,47,247,0.4)',
                  boxShadow: '0 0 20px rgba(123,47,247,0.2)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 200 }}
                whileHover={{
                  scale: 1.2,
                  boxShadow: '0 0 40px rgba(123,47,247,0.6)',
                  borderColor: '#7B2FF7',
                }}
              >
                {id}
              </motion.div>
            ))}
          </motion.div>

          {/* Dependency List */}
          <div
            className="rounded-xl p-8 mb-10"
            style={{
              background: 'rgba(123,47,247,0.03)',
              border: '1px solid rgba(123,47,247,0.15)',
            }}
          >
            <div className="font-orbitron text-[12px] tracking-[4px] text-purple mb-6">
              // DEPENDENCY EDGES
            </div>
            <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
              {DEPS.map((dep, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg"
                  style={{
                    background: 'rgba(123,47,247,0.06)',
                    border: '1px solid rgba(123,47,247,0.15)',
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{
                    background: 'rgba(123,47,247,0.12)',
                    borderColor: 'rgba(123,47,247,0.4)',
                  }}
                >
                  <span className="font-orbitron text-[12px] font-bold text-white">{dep.from}</span>
                  <span className="text-purple">→</span>
                  <span className="font-orbitron text-[12px] font-bold text-white">{dep.to}</span>
                  <span className="ml-auto text-[10px] font-orbitron text-pink">w:{dep.weight}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mission Status */}
          <motion.div
            className="rounded-xl p-10 text-center relative overflow-hidden"
            style={{
              background: 'rgba(0,255,136,0.03)',
              border: '1px solid rgba(0,255,136,0.2)',
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, #00FF88, transparent)' }}
            />
            <div
              className="font-orbitron text-[48px] font-black mb-3"
              style={{
                background: 'linear-gradient(135deg, #00FF88, #00F5FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 20px rgba(0,255,136,0.4))',
              }}
            >
              LEVEL 2
            </div>
            <div className="font-orbitron text-[12px] tracking-[6px] text-white/50 mb-4">
              DEPENDENCY MATRIX LOADED
            </div>
            <p className="text-[14px] text-white/45 max-w-[500px] mx-auto leading-[1.7]">
              The station dependency network has been initialized using the sorted order from Level 1.
              Analyze the weighted edges to find the critical synchronization path.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Back Button */}
      <div className="relative z-[2] text-center pb-20">
        <motion.button
          onClick={() => navigate('/')}
          className="font-orbitron text-[12px] tracking-[4px] px-12 py-4 rounded cursor-none text-cyan"
          style={{
            background: 'transparent',
            border: '1px solid rgba(0,245,255,0.3)',
            boxShadow: '0 0 20px rgba(0,245,255,0.1)',
          }}
          whileHover={{
            backgroundColor: 'rgba(0,245,255,0.06)',
            boxShadow: '0 0 40px rgba(0,245,255,0.3)',
          }}
        >
          ← BACK TO LEVEL 1
        </motion.button>
      </div>

      <Footer />
    </motion.div>
  );
}
