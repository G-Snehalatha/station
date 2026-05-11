import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STATIONS } from '../../data/stationData';

/* ─── Data: every step of the merge sort ─── */
const MERGE_STEPS = [
  // 0 – Input
  {
    type: 'input', phase: 0,
    label: 'CORRUPTED REGISTRY — ORIGINAL INPUT',
    desc: '14 station IDs loaded from corrupted registry. Beginning recovery sequence.',
    rows: [{ tag: '// INPUT', groups: [{ ids: ['QA','FM','BT','HX','DP','AK','RC','LM','ZF','KN','PE','CU','SJ','VG'], st: 'input' }] }],
    op: 'Loaded 14 stations. Values: QA=146 FM=147 BT=150 HX=160 DP=148 AK=140 RC=149 LM=153 ZF=160 KN=153 PE=149 CU=152 SJ=157 VG=157',
    log: { t:'prompt', p:'sys', c:'Corrupted registry loaded — initiating merge-sort recovery' },
    inv: 0, cmp: 0,
  },
  // 1 – Split level 1
  {
    type: 'split', phase: 1,
    label: 'DIVIDE: LEVEL 1 — HALVING ARRAY',
    desc: 'Recursively split the array at midpoint into two halves of 7 elements each.',
    rows: [{ tag:'// DIVIDE L1', groups:[
      {ids:['QA','FM','BT','HX','DP','AK','RC'],st:'split'},
      {ids:['LM','ZF','KN','PE','CU','SJ','VG'],st:'split'},
    ]}],
    op: 'Split: [QA,FM,BT,HX,DP,AK,RC] | [LM,ZF,KN,PE,CU,SJ,VG]',
    log: { t:'prompt', p:'sys', c:'Divide step: splitting into [7] + [7]' },
    inv: 0, cmp: 0,
  },
  // 2 – Split level 2
  {
    type: 'split', phase: 1,
    label: 'DIVIDE: LEVEL 2 — QUARTERING ARRAY',
    desc: 'Each half splits again into groups of 3 and 4 elements.',
    rows: [{ tag:'// DIVIDE L2', groups:[
      {ids:['QA','FM','BT'],st:'split'},
      {ids:['HX','DP','AK','RC'],st:'split'},
      {ids:['LM','ZF','KN'],st:'split'},
      {ids:['PE','CU','SJ','VG'],st:'split'},
    ]}],
    op: 'Subproblems: [QA,FM,BT] [HX,DP,AK,RC] [LM,ZF,KN] [PE,CU,SJ,VG]',
    log: { t:'prompt', p:'sys', c:'Divide step: 4 sub-arrays created' },
    inv: 0, cmp: 0,
  },
  // 3 – Split level 3
  {
    type: 'split', phase: 1,
    label: 'DIVIDE: LEVEL 3 — PAIRS & SINGLES',
    desc: 'Recursion continues — groups shrink to pairs and lone elements.',
    rows: [{ tag:'// DIVIDE L3', groups:[
      {ids:['QA','FM'],st:'split'},{ids:['BT'],st:'base'},
      {ids:['HX','DP'],st:'split'},{ids:['AK','RC'],st:'split'},
      {ids:['LM','ZF'],st:'split'},{ids:['KN'],st:'base'},
      {ids:['PE','CU'],st:'split'},{ids:['SJ','VG'],st:'split'},
    ]}],
    op: '[QA,FM] [BT] [HX,DP] [AK,RC] [LM,ZF] [KN] [PE,CU] [SJ,VG]',
    log: { t:'prompt', p:'sys', c:'Divide step: pairs and singles detected' },
    inv: 0, cmp: 0,
  },
  // 4 – Base cases
  {
    type: 'base', phase: 2,
    label: 'BASE CASE — ALL SINGLE ELEMENTS',
    desc: 'Recursion bottoms out. Every single-element array is trivially sorted. Merge phase begins.',
    rows: [{ tag:'// BASE CASES', groups: ['QA','FM','BT','HX','DP','AK','RC','LM','ZF','KN','PE','CU','SJ','VG'].map(id=>({ids:[id],st:'base'})) }],
    op: 'Base case: 14 single-element arrays — all trivially sorted. Starting merge phase.',
    log: { t:'out', p:'>', c:'Base case reached — beginning merge phase (inversion counting starts now)' },
    inv: 0, cmp: 0,
  },
  // 5 – Merge QA+FM
  {
    type: 'merge', phase: 3,
    label: 'MERGE 1: [QA] + [FM]',
    desc: 'Compare QA(146) vs FM(147). FM(147) > QA(146) so QA goes first — no inversion.',
    left: {ids:['QA'],label:'LEFT'}, right: {ids:['FM'],label:'RIGHT'}, result: {ids:['QA','FM']},
    rows: null,
    op: 'Compare QA(146) vs FM(147): QA first. Result: [QA,FM]. No inversion.',
    log: { t:'out', p:'>', c:'Merge [QA] + [FM] → [QA,FM] — 1 comparison, 0 inversions' },
    inv: 0, cmp: 1, invPair: null,
  },
  // 6 – Merge HX+DP
  {
    type: 'merge', phase: 3,
    label: 'MERGE 2: [HX] + [DP] — ⚡ INVERSION',
    desc: 'Compare HX(160) vs DP(148). HX > DP but i < j → INVERSION! DP must be placed first.',
    left: {ids:['HX'],label:'LEFT'}, right: {ids:['DP'],label:'RIGHT'}, result: {ids:['DP','HX']},
    rows: null,
    op: 'Compare HX(160) vs DP(148): HX(160) > DP(148) → INVERSION DETECTED! +1 inversion.',
    log: { t:'err', p:'!', c:'INVERSION: HX(160) > DP(148) at positions (2,4). Count: 1' },
    inv: 1, cmp: 1, invPair: ['HX','DP'], isInversion: true,
  },
  // 7 – Merge AK+RC
  {
    type: 'merge', phase: 3,
    label: 'MERGE 3: [AK] + [RC]',
    desc: 'Compare AK(140) vs RC(149). AK(140) < RC(149) → AK first, no inversion.',
    left: {ids:['AK'],label:'LEFT'}, right: {ids:['RC'],label:'RIGHT'}, result: {ids:['AK','RC']},
    rows: null,
    op: 'Compare AK(140) vs RC(149): AK first. Result: [AK,RC]. No inversion.',
    log: { t:'out', p:'>', c:'Merge [AK] + [RC] → [AK,RC] — 1 comparison, 0 inversions' },
    inv: 0, cmp: 1, invPair: null,
  },
  // 8 – Merge LM+ZF
  {
    type: 'merge', phase: 3,
    label: 'MERGE 4: [LM] + [ZF]',
    desc: 'Compare LM(153) vs ZF(160). LM < ZF → LM first, no inversion.',
    left: {ids:['LM'],label:'LEFT'}, right: {ids:['ZF'],label:'RIGHT'}, result: {ids:['LM','ZF']},
    rows: null,
    op: 'Compare LM(153) vs ZF(160): LM first. Result: [LM,ZF]. No inversion.',
    log: { t:'out', p:'>', c:'Merge [LM] + [ZF] → [LM,ZF] — 1 comparison, 0 inversions' },
    inv: 0, cmp: 1, invPair: null,
  },
  // 9 – Merge PE+CU
  {
    type: 'merge', phase: 3,
    label: 'MERGE 5: [PE] + [CU]',
    desc: 'Compare PE(149) vs CU(152). PE < CU → PE first, no inversion.',
    left: {ids:['PE'],label:'LEFT'}, right: {ids:['CU'],label:'RIGHT'}, result: {ids:['PE','CU']},
    rows: null,
    op: 'Compare PE(149) vs CU(152): PE first. Result: [PE,CU]. No inversion.',
    log: { t:'out', p:'>', c:'Merge [PE] + [CU] → [PE,CU] — 1 comparison, 0 inversions' },
    inv: 0, cmp: 1, invPair: null,
  },
  // 10 – Merge SJ+VG
  {
    type: 'merge', phase: 3,
    label: 'MERGE 6: [SJ] + [VG]',
    desc: 'Compare SJ(157) vs VG(157). Equal values — SJ placed first (stable). No inversion.',
    left: {ids:['SJ'],label:'LEFT'}, right: {ids:['VG'],label:'RIGHT'}, result: {ids:['SJ','VG']},
    rows: null,
    op: 'Compare SJ(157) vs VG(157): Equal — SJ first (stable sort). No inversion.',
    log: { t:'out', p:'>', c:'Merge [SJ] + [VG] → [SJ,VG] — equal values, stable placement' },
    inv: 0, cmp: 1, invPair: null,
  },
  // 11 – Merge BT + [QA,FM]
  {
    type: 'merge', phase: 3,
    label: 'MERGE 7: [BT] + [QA,FM]',
    desc: 'Merge BT(150) into sorted pair [QA(146),FM(147)]. QA first, FM second, BT last — no inversions.',
    left: {ids:['BT'],label:'LEFT'}, right: {ids:['QA','FM'],label:'RIGHT'}, result: {ids:['QA','FM','BT']},
    rows: null,
    op: 'Merging BT(150) + [QA(146),FM(147)]: QA<BT, FM<BT → BT appended. Result: [QA,FM,BT]',
    log: { t:'out', p:'>', c:'Merge [BT] + [QA,FM] → [QA,FM,BT] — 2 comparisons, 0 inversions' },
    inv: 0, cmp: 2, invPair: null,
  },
  // 12 – Merge [DP,HX] + [AK,RC] — big inversions
  {
    type: 'merge', phase: 3,
    label: 'MERGE 8: [DP,HX] + [AK,RC] — ⚡ 2 INVERSIONS',
    desc: 'AK(140) < DP(148) → AK jumps from right over DP and HX → 2 inversions detected in merge step.',
    left: {ids:['DP','HX'],label:'LEFT'}, right: {ids:['AK','RC'],label:'RIGHT'}, result: {ids:['AK','DP','RC','HX']},
    rows: null,
    op: 'AK(140) moves left over DP(148) and HX(160): 2 inversions. RC(149) between DP,HX: 1 inversion. Total: +3',
    log: { t:'err', p:'!', c:'INVERSIONS: AK crosses DP,HX (+2) | RC crosses HX (+1) → +3 inversions total this merge' },
    inv: 3, cmp: 3, invPair: ['DP','AK'], isInversion: true,
  },
  // 13 – Merge KN + [LM,ZF]
  {
    type: 'merge', phase: 3,
    label: 'MERGE 9: [KN] + [LM,ZF]',
    desc: 'KN(153) vs LM(153): equal → KN first. Then ZF(160) appended. No inversion.',
    left: {ids:['KN'],label:'LEFT'}, right: {ids:['LM','ZF'],label:'RIGHT'}, result: {ids:['KN','LM','ZF']},
    rows: null,
    op: 'KN(153) = LM(153) → KN first (stable). ZF appended. Result: [KN,LM,ZF]',
    log: { t:'out', p:'>', c:'Merge [KN] + [LM,ZF] → [KN,LM,ZF] — 2 comparisons, 0 inversions' },
    inv: 0, cmp: 2, invPair: null,
  },
  // 14 – Merge [PE,CU] + [SJ,VG]
  {
    type: 'merge', phase: 3,
    label: 'MERGE 10: [PE,CU] + [SJ,VG]',
    desc: 'PE(149)<SJ(157), CU(152)<SJ(157) → both left elements go first. No inversions.',
    left: {ids:['PE','CU'],label:'LEFT'}, right: {ids:['SJ','VG'],label:'RIGHT'}, result: {ids:['PE','CU','SJ','VG']},
    rows: null,
    op: 'PE(149)<SJ, CU(152)<SJ — both left elements precede right. No inversions.',
    log: { t:'out', p:'>', c:'Merge [PE,CU] + [SJ,VG] → [PE,CU,SJ,VG] — 3 comparisons, 0 inversions' },
    inv: 0, cmp: 3, invPair: null,
  },
  // 15 – Mega merge left halves
  {
    type: 'merge', phase: 3,
    label: 'MERGE 11: [QA,FM,BT] + [AK,DP,RC,HX] — ⚡ 9 INVERSIONS',
    desc: 'Merging left sub-halves. AK(140) must jump past QA,FM,BT → 3 inversions. Multiple further crossings.',
    left: {ids:['QA','FM','BT'],label:'LEFT'}, right: {ids:['AK','DP','RC','HX'],label:'RIGHT'}, result: {ids:['AK','QA','FM','BT','DP','RC','HX']},
    rows: null,
    op: 'AK jumps 3 elements (+3), DP after QA,FM (+2), RC after QA,FM (+2), HX after BT (+2) = +9 inversions',
    log: { t:'err', p:'!', c:'INVERSIONS: AK(+3) DP(+2) RC(+2) HX(+2) = +9 inversions in this merge' },
    inv: 9, cmp: 6, invPair: ['QA','AK'], isInversion: true,
  },
  // 16 – Mega merge right halves
  {
    type: 'merge', phase: 3,
    label: 'MERGE 12: [KN,LM,ZF] + [PE,CU,SJ,VG] — ⚡ 4 INVERSIONS',
    desc: 'Merging right sub-halves. PE(149) and CU(152) both cross KN(153) and LM(153).',
    left: {ids:['KN','LM','ZF'],label:'LEFT'}, right: {ids:['PE','CU','SJ','VG'],label:'RIGHT'}, result: {ids:['PE','CU','KN','LM','SJ','VG','ZF']},
    rows: null,
    op: 'PE(149)<KN(153) → crosses KN,LM (+2). CU(152)<KN(153) → crosses KN,LM (+2) = +4 inversions',
    log: { t:'err', p:'!', c:'INVERSIONS: PE crosses KN,LM (+2) | CU crosses KN,LM (+2) = +4 inversions' },
    inv: 4, cmp: 5, invPair: ['KN','PE'], isInversion: true,
  },
  // 17 – FINAL MERGE
  {
    type: 'final-merge', phase: 3,
    label: '🔥 FINAL MERGE — COMBINING ALL',
    desc: 'The grand merge of both 7-element halves. Remaining inversions detected during final cross-merge.',
    left: {ids:['AK','QA','FM','BT','DP','RC','HX'],label:'LEFT HALF'}, right: {ids:['PE','CU','KN','LM','SJ','VG','ZF'],label:'RIGHT HALF'},
    result: {ids:['AK','QA','FM','DP','RC','PE','BT','CU','LM','KN','SJ','VG','HX','ZF']},
    rows: null,
    op: 'Final merge of both 7-element sorted halves. Cross-comparisons reveal remaining inversions.',
    log: { t:'err', p:'!', c:'FINAL MERGE: additional inversions resolved — total accumulating...' },
    inv: 8, cmp: 12, invPair: ['HX','PE'], isInversion: true,
  },
  // 18 – Done
  {
    type: 'done', phase: 4,
    label: '✓ RECOVERY COMPLETE — 25 INVERSIONS',
    desc: 'Merge sort complete! 25 total inversions found. Station registry fully restored to ascending order.',
    rows: [{ tag:'// SORTED OUTPUT', groups: [{
      ids: ['AK','QA','FM','DP','RC','PE','BT','CU','LM','KN','SJ','VG','HX','ZF'], st:'done'
    }]}],
    op: '✓ Sorted: AK(140) → QA(146) → FM(147) → DP(148) → RC(149) → PE(149) → BT(150) → CU(152) → LM(153) → KN(153) → SJ(157) → VG(157) → HX(160) → ZF(160)',
    log: { t:'prompt', p:'sys', c:'Synchronization successful ✓ — Registry restored, 25 inversions resolved' },
    inv: 0, cmp: 0,
  },
];

// Compute running totals
let runInv = 0;
let runCmp = 0;
const STEP_TOTALS = MERGE_STEPS.map(s => {
  runInv += (s.inv || 0);
  runCmp += (s.cmp || 0);
  return { inv: runInv, cmp: runCmp };
});

const STATION_MAP = Object.fromEntries(STATIONS.map(s => [s.id, s.v]));

const PHASES = ['INPUT','SPLIT','BASE','MERGE','SORTED'];
const PHASE_COLORS = ['#00F5FF','#7B2FF7','#FFD700','#FF4D9D','#00FF88'];

function StationChip({ id, highlight = '' }) {
  const v = STATION_MAP[id];
  const base = 'flex flex-col items-center gap-[1px] px-[7px] py-[6px] rounded-md min-w-[44px] border transition-all duration-300 select-none';
  const styles = {
    '': {
      border: '1px solid rgba(123,47,247,0.3)',
      background: 'rgba(123,47,247,0.08)',
    },
    split: {
      border: '1px solid rgba(0,245,255,0.3)',
      background: 'rgba(0,245,255,0.06)',
    },
    base: {
      border: '1px solid rgba(255,215,0,0.4)',
      background: 'rgba(255,215,0,0.06)',
    },
    comparing: {
      border: '1px solid rgba(255,215,0,0.8)',
      background: 'rgba(255,215,0,0.12)',
      boxShadow: '0 0 12px rgba(255,215,0,0.4)',
      animation: 'chipPulse 0.5s ease infinite alternate',
    },
    inversion: {
      border: '1px solid rgba(255,77,157,0.9)',
      background: 'rgba(255,77,157,0.16)',
      boxShadow: '0 0 18px rgba(255,77,157,0.6)',
    },
    placed: {
      border: '1px solid rgba(0,255,136,0.5)',
      background: 'rgba(0,255,136,0.09)',
    },
    done: {
      border: '1px solid rgba(0,255,136,0.5)',
      background: 'rgba(0,255,136,0.09)',
      boxShadow: '0 0 8px rgba(0,255,136,0.2)',
    },
  };

  return (
    <div
      className={base}
      style={styles[highlight] || styles['']}
    >
      <span style={{ fontFamily: "'Orbitron', monospace", fontSize: 11, fontWeight: 700, color: '#fff' }}>{id}</span>
      <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>{v}</span>
    </div>
  );
}

function GroupBox({ ids, st, active, merging }) {
  const groupStyle = {
    display: 'flex', gap: 4, padding: '8px 10px', borderRadius: 10,
    border: '1px solid',
    transition: 'all 0.4s',
    ...(st === 'done' || st === 'placed'
      ? { borderColor: 'rgba(0,255,136,0.4)', background: 'rgba(0,255,136,0.05)', boxShadow: '0 0 20px rgba(0,255,136,0.1)' }
      : st === 'base'
      ? { borderColor: 'rgba(255,215,0,0.4)', background: 'rgba(255,215,0,0.04)', boxShadow: '0 0 12px rgba(255,215,0,0.1)' }
      : merging
      ? { borderColor: 'rgba(255,215,0,0.5)', background: 'rgba(255,215,0,0.04)', boxShadow: '0 0 20px rgba(255,215,0,0.15)' }
      : active
      ? { borderColor: 'rgba(0,245,255,0.4)', background: 'rgba(0,245,255,0.05)', boxShadow: '0 0 15px rgba(0,245,255,0.12)' }
      : { borderColor: 'rgba(0,245,255,0.15)', background: 'rgba(0,245,255,0.02)' }),
  };

  return (
    <div style={groupStyle}>
      {ids.map(id => <StationChip key={id} id={id} highlight={st === 'done' || st === 'placed' ? 'done' : st === 'base' ? 'base' : st === 'split' ? 'split' : ''} />)}
    </div>
  );
}

function MergePanel({ step }) {
  const isInv = step.isInversion;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-start',
        justifyContent: 'center', padding: '16px 12px',
        border: `1px solid ${isInv ? 'rgba(255,77,157,0.25)' : 'rgba(255,215,0,0.15)'}`,
        borderRadius: 12,
        background: isInv ? 'rgba(255,77,157,0.03)' : 'rgba(255,215,0,0.02)',
        boxShadow: isInv ? '0 0 30px rgba(255,77,157,0.1)' : 'none',
      }}
    >
      {/* Left */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 9, letterSpacing: 2, color: 'rgba(0,245,255,0.5)', marginBottom: 2 }}>
          {step.left.label}
        </div>
        <div style={{ display: 'flex', gap: 3, padding: '6px 8px', borderRadius: 8, border: '1px solid rgba(0,245,255,0.3)', background: 'rgba(0,245,255,0.05)' }}>
          {step.left.ids.map(id => (
            <StationChip key={id} id={id} highlight={isInv && step.invPair?.[0] === id ? 'inversion' : 'comparing'} />
          ))}
        </div>
      </div>

      <div style={{ color: 'rgba(255,215,0,0.5)', fontSize: 22, alignSelf: 'center', paddingTop: 20 }}>⊕</div>

      {/* Right */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 9, letterSpacing: 2, color: 'rgba(123,47,247,0.5)', marginBottom: 2 }}>
          {step.right.label}
        </div>
        <div style={{ display: 'flex', gap: 3, padding: '6px 8px', borderRadius: 8, border: '1px solid rgba(123,47,247,0.35)', background: 'rgba(123,47,247,0.06)', flexWrap: 'wrap' }}>
          {step.right.ids.map(id => (
            <StationChip key={id} id={id} highlight={isInv && step.invPair?.[1] === id ? 'inversion' : 'comparing'} />
          ))}
        </div>
      </div>

      <div style={{ color: isInv ? 'rgba(255,77,157,0.6)' : 'rgba(0,255,136,0.5)', fontSize: 22, alignSelf: 'center', paddingTop: 20 }}>→</div>

      {/* Result */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 9, letterSpacing: 2, color: 'rgba(0,255,136,0.6)', marginBottom: 2 }}>
          MERGED {isInv ? `⚡ +${step.inv} INV` : '✓'}
        </div>
        <div style={{ display: 'flex', gap: 3, padding: '6px 8px', borderRadius: 8, border: '1px solid rgba(0,255,136,0.35)', background: 'rgba(0,255,136,0.06)', flexWrap: 'wrap' }}>
          {step.result.ids.map(id => (
            <StationChip key={id} id={id} highlight="placed" />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function MergeSortViz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1400);
  const [logs, setLogs] = useState([]);
  const termRef = useRef(null);
  const timerRef = useRef(null);

  const step = MERGE_STEPS[currentStep];
  const totals = STEP_TOTALS[currentStep];

  const addLog = useCallback((log) => {
    setLogs(prev => [...prev.slice(-30), log]);
  }, []);

  const goTo = useCallback((idx) => {
    if (idx < 0 || idx >= MERGE_STEPS.length) return;
    setCurrentStep(idx);
    addLog(MERGE_STEPS[idx].log);
  }, [addLog]);

  const next = useCallback(() => {
    setCurrentStep(prev => {
      const n = Math.min(prev + 1, MERGE_STEPS.length - 1);
      addLog(MERGE_STEPS[n].log);
      return n;
    });
  }, [addLog]);

  const prev = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, []);

  const restart = useCallback(() => {
    setPlaying(false);
    clearTimeout(timerRef.current);
    setCurrentStep(0);
    setLogs([]);
    addLog(MERGE_STEPS[0].log);
  }, [addLog]);

  useEffect(() => {
    if (!playing) { clearTimeout(timerRef.current); return; }
    if (currentStep >= MERGE_STEPS.length - 1) { setPlaying(false); return; }
    timerRef.current = setTimeout(() => {
      next();
    }, speed);
    return () => clearTimeout(timerRef.current);
  }, [playing, currentStep, speed, next]);

  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
  }, [logs]);

  const progress = ((currentStep + 1) / MERGE_STEPS.length) * 100;
  const phaseColor = PHASE_COLORS[step.phase] || '#00F5FF';

  return (
    <div style={{ marginBottom: 40 }}>
      {/* Stats */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16, justifyContent: 'center' }}>
        {[
          { label: 'Step', val: `${currentStep + 1}/${MERGE_STEPS.length}`, color: '#00F5FF' },
          { label: 'Inversions', val: totals.inv, color: '#FF4D9D' },
          { label: 'Comparisons', val: totals.cmp, color: '#FFD700' },
          { label: 'Phase', val: PHASES[step.phase], color: phaseColor },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, minWidth: 100, maxWidth: 160, padding: '12px 14px', borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(0,0,0,0.3)',
            textAlign: 'center',
          }}>
            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 20, fontWeight: 900, color: s.color, textShadow: `0 0 15px ${s.color}50` }}>
              {s.val}
            </div>
            <div style={{ fontSize: 9, letterSpacing: 2, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginTop: 3 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden', marginBottom: 14 }}>
        <div style={{ height: '100%', width: `${progress}%`, background: `linear-gradient(90deg, #00F5FF, #7B2FF7)`, transition: 'width 0.5s ease', boxShadow: '0 0 8px #00F5FF' }} />
      </div>

      {/* Phase pills */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 14, flexWrap: 'wrap' }}>
        {PHASES.map((ph, i) => (
          <div key={ph} style={{
            padding: '5px 14px', borderRadius: 20,
            fontFamily: "'Orbitron', monospace", fontSize: 9, letterSpacing: 3,
            border: `1px solid ${i === step.phase ? PHASE_COLORS[i] : 'rgba(255,255,255,0.1)'}`,
            color: i === step.phase ? PHASE_COLORS[i] : i < step.phase ? 'rgba(0,255,136,0.5)' : 'rgba(255,255,255,0.25)',
            background: i === step.phase ? `${PHASE_COLORS[i]}12` : 'transparent',
            transition: 'all 0.4s',
          }}>
            {i < step.phase ? '✓ ' : ''}{ph}
          </div>
        ))}
      </div>

      {/* Step label */}
      <div style={{ textAlign: 'center', fontFamily: "'Orbitron', monospace", fontSize: 11, letterSpacing: 4, color: 'rgba(255,255,255,0.35)', marginBottom: 14, minHeight: 18 }}>
        <span style={{ color: phaseColor }}>{step.label}</span>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
        {[
          { label: '◀◀ FIRST', action: () => goTo(0) },
          { label: '◀ PREV', action: prev },
          { label: playing ? '⏸ PAUSE' : '▶ PLAY', action: () => setPlaying(p => !p), color: playing ? '#FF4D9D' : '#00F5FF' },
          { label: 'NEXT ▶', action: next },
          { label: 'LAST ▶▶', action: () => goTo(MERGE_STEPS.length - 1) },
          { label: '↺ RESET', action: restart },
        ].map(b => (
          <button
            key={b.label}
            onClick={b.action}
            style={{
              fontFamily: "'Orbitron', monospace", fontSize: 9, letterSpacing: 3,
              padding: '8px 16px', borderRadius: 6,
              border: `1px solid ${b.color || '#7B2FF7'}`,
              color: b.color || '#7B2FF7',
              background: 'transparent', cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = `${b.color || '#7B2FF7'}18`; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          >
            {b.label}
          </button>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: 2 }}>
          <span>SPEED</span>
          <select
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            style={{ background: '#0a0f2a', border: '1px solid rgba(0,245,255,0.2)', color: '#00F5FF', padding: '6px 8px', borderRadius: 4, fontSize: 9, fontFamily: "'Orbitron', monospace", cursor: 'pointer' }}
          >
            <option value={2500}>SLOW</option>
            <option value={1400}>NORMAL</option>
            <option value={700}>FAST</option>
            <option value={280}>TURBO</option>
          </select>
        </div>
      </div>

      {/* Main visualization */}
      <div style={{
        background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(0,245,255,0.1)',
        borderRadius: 14, padding: '20px 14px', marginBottom: 12, minHeight: 140,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, #00F5FF, transparent)' }} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {/* Rows-based display (input/split/base/done) */}
            {step.rows && step.rows.map((row, ri) => (
              <div key={ri} style={{ marginBottom: ri < step.rows.length - 1 ? 16 : 0 }}>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 9, letterSpacing: 2, color: 'rgba(255,255,255,0.2)', marginBottom: 8 }}>
                  {row.tag}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
                  {row.groups.map((g, gi) => (
                    <GroupBox key={gi} ids={g.ids} st={g.st} active={true} />
                  ))}
                </div>
              </div>
            ))}

            {/* Merge panel */}
            {(step.type === 'merge' || step.type === 'final-merge') && step.left && (
              <MergePanel step={step} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Operation description */}
      <div style={{
        padding: '12px 16px', borderRadius: 10,
        border: `1px solid ${step.isInversion ? 'rgba(255,77,157,0.2)' : 'rgba(0,245,255,0.08)'}`,
        background: step.isInversion ? 'rgba(255,77,157,0.04)' : 'rgba(0,0,0,0.2)',
        marginBottom: 12, fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7,
      }}>
        <span style={{ fontFamily: "'Orbitron', monospace", fontSize: 10, letterSpacing: 3, color: phaseColor }}>// ANALYSIS  </span>
        {step.desc}
      </div>

      {/* Inversion alert */}
      <AnimatePresence>
        {step.isInversion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{
              padding: '10px 16px', borderRadius: 8, marginBottom: 12,
              border: '1px solid rgba(255,77,157,0.5)',
              background: 'rgba(255,77,157,0.08)',
              boxShadow: '0 0 20px rgba(255,77,157,0.2)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}
          >
            <span style={{ fontSize: 18 }}>⚡</span>
            <div>
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 11, letterSpacing: 3, color: '#FF4D9D' }}>
                INVERSION DETECTED: {step.invPair?.join(' > ')}  (+{step.inv})
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
                Element from right subarray ({step.invPair?.[1]}) placed before left ({step.invPair?.[0]}) — inversion resolved
              </div>
            </div>
            <div style={{ marginLeft: 'auto', fontFamily: "'Orbitron', monospace", fontSize: 20, fontWeight: 900, color: '#FF4D9D' }}>
              {totals.inv}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terminal log */}
      <div
        ref={termRef}
        style={{
          background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(0,245,255,0.08)',
          borderRadius: 10, padding: '12px 14px', maxHeight: 150, overflowY: 'auto',
          fontFamily: 'monospace', fontSize: 12, lineHeight: 1.8,
        }}
      >
        {logs.map((log, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, opacity: i < logs.length - 5 ? 0.4 : 1, transition: 'opacity 0.3s' }}>
            <span style={{ color: log.t === 'prompt' ? '#00F5FF' : log.t === 'err' ? '#FF4D9D' : '#00FF88', flexShrink: 0 }}>{log.p}</span>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>{log.c}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
