import { motion } from 'framer-motion';
import { STATIONS } from '../../data/stationData';
import SectionHeader from '../ui/SectionHeader';
import TerminalHeader from '../ui/TerminalHeader';
import GlowButton from '../ui/GlowButton';
import { useSolution } from '../../context/SolutionContext';

export default function ProblemSection() {
  const { revealSolution, revealed } = useSolution();

  const handleReveal = () => {
    revealSolution();
    setTimeout(() => {
      const el = document.querySelector('#solutionSection');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <section id="problem" className="relative z-[2] px-12 pb-20 md:px-5">
      <SectionHeader tag="// MISSION BRIEFING" title="Problem Statement" />

      <div className="max-w-[1000px] mx-auto">
        {/* Main Problem Panel */}
        <motion.div
          className="relative overflow-hidden rounded-xl mb-6 p-10 md:p-6"
          style={{
            background: 'rgba(0,245,255,0.02)',
            border: '1px solid rgba(0,245,255,0.12)',
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Top glow line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #00F5FF, transparent)' }}
          />

          <TerminalHeader title="STATION_REGISTRY — CORRUPTED SECTOR" />

          <div className="text-[15px] leading-[1.85] text-white/70">
            <p className="mb-4">
              The outer control ring of the smart city has suffered a{' '}
              <strong className="text-cyan font-semibold">synchronization failure</strong>.
              The registry containing the city's primary control stations has become corrupted,
              leaving the activation sequence completely disordered.
            </p>
            <p className="mb-4">
              Each station is identified using a{' '}
              <strong className="text-cyan font-semibold">unique two-letter ID</strong>,
              but the system can no longer interpret them directly. Before recovery can begin,
              every station must first be converted into its{' '}
              <strong className="text-cyan font-semibold">numerical signal representation</strong>.
            </p>
            <p className="mb-4">
              As emergency recovery mode activates, the central console displays the following message:
            </p>

            <blockquote
              className="my-4 pl-5 italic text-[14px] text-white/55"
              style={{ borderLeft: '2px solid #7B2FF7' }}
            >
              "Station registry corruption detected. Signal ordering integrity has been compromised.
              Convert all station identifiers into numerical form and restore the correct sequence
              before synchronization can continue."
            </blockquote>

            <p className="mb-4">The signal value of a station is computed using:</p>

            <div
              className="inline-block font-orbitron text-[14px] px-6 py-3 my-4 rounded-md text-cyan"
              style={{
                border: '1px solid rgba(0,245,255,0.3)',
                background: 'rgba(0,245,255,0.05)',
                boxShadow: '0 0 20px rgba(0,245,255,0.1), inset 0 0 15px rgba(0,245,255,0.03)',
              }}
            >
              Value = ASCII(letter₁) + ASCII(letter₂)
            </div>

            <p className="mt-4">
              You are given a list of <strong className="text-cyan">14 station IDs</strong>{' '}
              representing the corrupted registry order:
            </p>
          </div>

          {/* Station Input Chips */}
          <div className="flex flex-wrap gap-[10px] my-5">
            {STATIONS.map((s, i) => (
              <motion.div
                key={s.id}
                className="font-orbitron text-[12px] font-bold px-[18px] py-2 rounded-md text-white/85 tracking-[2px] cursor-none"
                style={{
                  background: 'rgba(123,47,247,0.12)',
                  border: '1px solid rgba(123,47,247,0.35)',
                }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{
                  background: 'rgba(123,47,247,0.25)',
                  borderColor: 'rgba(123,47,247,0.6)',
                  y: -2,
                  boxShadow: '0 4px 20px rgba(123,47,247,0.3)',
                }}
              >
                {s.id}
              </motion.div>
            ))}
          </div>

          <div className="text-[15px] text-white/70 mt-6">
            <p className="font-semibold text-cyan mb-2">Your task is to:</p>
          </div>

          {/* Task List */}
          <ul className="flex flex-col gap-3 my-4">
            {[
              'Compute the numerical value of every station using the ASCII formula',
              'Restore the stations into ascending order based on their signal values',
              <>Determine how disordered the original arrangement was — measured by{' '}
                <strong className="text-cyan">inversion count</strong></>,
            ].map((task, i) => (
              <li
                key={i}
                className="flex items-center gap-[14px] px-[18px] py-3 rounded-lg text-[14px] text-white/75"
                style={{
                  background: 'rgba(0,217,255,0.04)',
                  border: '1px solid rgba(0,217,255,0.1)',
                }}
              >
                <div
                  className="w-[26px] h-[26px] rounded-full flex-shrink-0 flex items-center justify-center font-orbitron text-[10px] font-bold text-cyan"
                  style={{
                    background: 'rgba(0,245,255,0.1)',
                    border: '1px solid rgba(0,245,255,0.3)',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                {task}
              </li>
            ))}
          </ul>

          <div className="text-[15px] text-white/70 mt-5 mb-2">
            <p className="font-semibold text-cyan">Inversion condition:</p>
          </div>
          <div
            className="inline-block font-orbitron text-[14px] px-6 py-3 rounded-md text-cyan"
            style={{
              border: '1px solid rgba(0,245,255,0.3)',
              background: 'rgba(0,245,255,0.05)',
              boxShadow: '0 0 20px rgba(0,245,255,0.1), inset 0 0 15px rgba(0,245,255,0.03)',
            }}
          >
            i &lt; j &nbsp;&nbsp;AND&nbsp;&nbsp; Value(i) &gt; Value(j)
          </div>

          {/* Clue Box */}
          <div
            className="flex items-start gap-4 mt-5 p-5 rounded-lg"
            style={{
              background: 'rgba(255,215,0,0.04)',
              border: '1px solid rgba(255,215,0,0.2)',
            }}
          >
            <span className="text-[22px] flex-shrink-0">💡</span>
            <div className="text-[14px] text-white/65 leading-[1.7]">
              <strong className="text-gold">Clue:</strong> The optimal strategy recursively divides
              data into smaller sections, solves each independently, then combines them while counting
              misplaced pairs — similar to <strong className="text-gold">Merge Sort</strong>.
            </div>
          </div>
        </motion.div>

        {/* Show Solution Button */}
        {!revealed && (
          <div className="flex justify-center">
            <motion.button
              onClick={handleReveal}
              className="relative overflow-hidden block font-orbitron text-[13px] font-bold tracking-[4px] px-16 py-[18px] rounded cursor-none uppercase transition-all duration-300 text-pink"
              style={{
                background: 'transparent',
                border: '1px solid #FF4D9D',
                boxShadow: '0 0 30px rgba(255,77,157,0.2), inset 0 0 20px rgba(255,77,157,0.03)',
              }}
              whileHover={{
                y: -3,
                backgroundColor: 'rgba(255,77,157,0.08)',
                boxShadow: '0 0 60px rgba(255,77,157,0.5), inset 0 0 30px rgba(255,77,157,0.08)',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,77,157,0.06), transparent)',
                }}
              />
              ⚡ SHOW SOLUTION
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
