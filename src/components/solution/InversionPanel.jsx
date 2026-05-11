import { useCounter } from '../../hooks/useCounter';
import { INVERSION_COUNT } from '../../data/stationData';

export default function InversionPanel({ active }) {
  const count = useCounter(INVERSION_COUNT, 1600, active);

  return (
    <div
      className="relative overflow-hidden rounded-xl text-center p-10 mb-10"
      style={{
        background: 'rgba(255,77,157,0.03)',
        border: '1px solid rgba(255,77,157,0.2)',
      }}
    >
      {/* Top line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #FF4D9D, transparent)' }}
      />

      <div
        className="font-orbitron text-[96px] font-black leading-none mb-3 text-gradient-inv animate-countGlow"
        style={{ filter: 'drop-shadow(0 0 30px rgba(255,77,157,0.4))' }}
      >
        {count}
      </div>

      <div className="font-orbitron text-[12px] tracking-[4px] text-white/45">
        TOTAL INVERSIONS DETECTED
      </div>

      <div
        className="mt-5 inline-block px-6 py-[14px] rounded-md font-orbitron text-[13px] text-pink"
        style={{
          background: 'rgba(255,77,157,0.06)',
          border: '1px solid rgba(255,77,157,0.2)',
          boxShadow: '0 0 15px rgba(255,77,157,0.1)',
        }}
      >
        i &lt; j &nbsp;∧&nbsp; Value(i) &gt; Value(j)
      </div>

      <p className="mt-5 text-[14px] text-white/45 max-w-[500px] mx-auto leading-[1.7]">
        Using the Merge Sort divide-and-conquer approach, inversions are counted during the merge
        step whenever an element from the right subarray is placed before elements of the left subarray.
      </p>
    </div>
  );
}
