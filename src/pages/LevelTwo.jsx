import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

/* ─── Graph data ─── */
const SORTED_ORDER = ['AK','QA','FM','DP','RC','PE','BT','CU','LM','KN','SJ','VG','HX','ZF'];

const STATION_VALUES = {AK:140,QA:146,FM:147,DP:148,RC:149,PE:149,BT:150,CU:152,LM:153,KN:153,SJ:157,VG:157,HX:160,ZF:160};

// Dependency edges (directed, weighted)
const EDGES = [
  {from:'AK',to:'QA',w:3},{from:'QA',to:'FM',w:5},{from:'FM',to:'DP',w:2},
  {from:'DP',to:'RC',w:4},{from:'RC',to:'PE',w:1},{from:'PE',to:'BT',w:6},
  {from:'BT',to:'CU',w:3},{from:'CU',to:'LM',w:5},{from:'LM',to:'KN',w:2},
  {from:'KN',to:'SJ',w:4},{from:'SJ',to:'VG',w:3},{from:'VG',to:'HX',w:1},
  {from:'HX',to:'ZF',w:2},{from:'AK',to:'BT',w:7},{from:'FM',to:'LM',w:4},
  {from:'AK',to:'RC',w:9},{from:'QA',to:'CU',w:6},{from:'DP',to:'KN',w:5},
  {from:'PE',to:'SJ',w:8},{from:'BT',to:'VG',w:4},
];

// Topo sort steps using Kahn's algorithm
const TOPO_STEPS = [
  {
    type:'init', label:'COMPUTE IN-DEGREES',
    desc:'Calculate the number of incoming edges for each station. Stations with in-degree 0 have no dependencies — they can activate first.',
    inDegrees:{AK:0,QA:1,FM:1,DP:1,RC:2,PE:2,BT:3,CU:2,LM:2,KN:2,SJ:2,VG:2,HX:1,ZF:1},
    ready:['AK'],
    sorted:[],
    log:{t:'prompt',p:'sys',c:'In-degrees computed. AK has 0 in-degree — queue initialized with AK'},
  },
  {
    type:'dequeue', label:'DEQUEUE AK — PROCESS FIRST',
    desc:'AK has in-degree 0. Remove AK from queue, add to sorted output. Decrement in-degrees of all stations AK points to.',
    processing:'AK',
    newly_ready:['QA'],
    sorted:['AK'],
    log:{t:'out',p:'>',c:'Dequeued AK(140). Reduced QA,BT,RC in-degrees. QA→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE QA — PROCESS SECOND',
    desc:'QA now has in-degree 0. Process QA, reduce FM and CU in-degrees. FM reaches 0.',
    processing:'QA',
    newly_ready:['FM'],
    sorted:['AK','QA'],
    log:{t:'out',p:'>',c:'Dequeued QA(146). Reduced FM,CU in-degrees. FM→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE FM',
    desc:'FM processed. Reduces DP and LM in-degrees. DP reaches 0.',
    processing:'FM',
    newly_ready:['DP'],
    sorted:['AK','QA','FM'],
    log:{t:'out',p:'>',c:'Dequeued FM(147). Reduced DP,LM in-degrees. DP→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE DP',
    desc:'DP processed. Reduces RC and KN in-degrees.',
    processing:'DP',
    newly_ready:[],
    sorted:['AK','QA','FM','DP'],
    log:{t:'out',p:'>',c:'Dequeued DP(148). Reduced RC,KN in-degrees. No new nodes reach 0.'},
  },
  {
    type:'dequeue', label:'DEQUEUE RC — AK CONTRIBUTION COUNTS',
    desc:'RC had 2 incoming edges (from DP and AK). Both removed now — RC added to sorted order.',
    processing:'RC',
    newly_ready:['PE'],
    sorted:['AK','QA','FM','DP','RC'],
    log:{t:'out',p:'>',c:'Dequeued RC(149). Both incoming edges cleared. PE→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE PE',
    desc:'PE processed. Reduces BT and SJ in-degrees.',
    processing:'PE',
    newly_ready:[],
    sorted:['AK','QA','FM','DP','RC','PE'],
    log:{t:'out',p:'>',c:'Dequeued PE(149). Reduced BT,SJ in-degrees. Not yet at 0.'},
  },
  {
    type:'dequeue', label:'DEQUEUE BT — 3 DEPENDENCIES CLEARED',
    desc:'BT had 3 incoming (AK, PE, CU). Now all cleared. BT processed, reducing CU and VG.',
    processing:'BT',
    newly_ready:['CU'],
    sorted:['AK','QA','FM','DP','RC','PE','BT'],
    log:{t:'out',p:'>',c:'Dequeued BT(150). 3 in-edges cleared. CU→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE CU',
    desc:'CU processed. Reduces LM in-degree.',
    processing:'CU',
    newly_ready:['LM'],
    sorted:['AK','QA','FM','DP','RC','PE','BT','CU'],
    log:{t:'out',p:'>',c:'Dequeued CU(152). LM→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE LM',
    desc:'LM processed. Reduces KN in-degree.',
    processing:'LM',
    newly_ready:['KN'],
    sorted:['AK','QA','FM','DP','RC','PE','BT','CU','LM'],
    log:{t:'out',p:'>',c:'Dequeued LM(153). KN→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE KN',
    desc:'KN processed. Reduces SJ in-degree.',
    processing:'KN',
    newly_ready:[],
    sorted:['AK','QA','FM','DP','RC','PE','BT','CU','LM','KN'],
    log:{t:'out',p:'>',c:'Dequeued KN(153). Reduced SJ in-degree. SJ not yet 0.'},
  },
  {
    type:'dequeue', label:'DEQUEUE SJ — PE + KN CLEARED',
    desc:'SJ now has all incoming edges cleared. Process SJ, push VG.',
    processing:'SJ',
    newly_ready:['VG'],
    sorted:['AK','QA','FM','DP','RC','PE','BT','CU','LM','KN','SJ'],
    log:{t:'out',p:'>',c:'Dequeued SJ(157). VG→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE VG',
    desc:'VG processed. Reduces HX in-degree.',
    processing:'VG',
    newly_ready:['HX'],
    sorted:['AK','QA','FM','DP','RC','PE','BT','CU','LM','KN','SJ','VG'],
    log:{t:'out',p:'>',c:'Dequeued VG(157). HX→0, added to queue.'},
  },
  {
    type:'dequeue', label:'DEQUEUE HX',
    desc:'HX processed. Reduces ZF in-degree to 0.',
    processing:'HX',
    newly_ready:['ZF'],
    sorted:['AK','QA','FM','DP','RC','PE','BT','CU','LM','KN','SJ','VG','HX'],
    log:{t:'out',p:'>',c:'Dequeued HX(160). ZF→0, added to queue.'},
  },
  {
    type:'done', label:'✓ TOPOLOGICAL ORDER COMPLETE',
    desc:'All 14 stations processed in valid dependency order. No cycles detected. Synchronization sequence ready.',
    processing:'ZF',
    newly_ready:[],
    sorted:['AK','QA','FM','DP','RC','PE','BT','CU','LM','KN','SJ','VG','HX','ZF'],
    log:{t:'prompt',p:'sys',c:'Topological sort complete ✓ — 14 nodes, 20 edges, 0 cycles. Sync sequence locked.'},
  },
];

const NODE_POSITIONS = {
  AK:{x:60,y:200}, QA:{x:160,y:120}, FM:{x:270,y:60},
  DP:{x:390,y:80},  RC:{x:490,y:160}, PE:{x:570,y:260},
  BT:{x:460,y:340}, CU:{x:340,y:400}, LM:{x:220,y:380},
  KN:{x:120,y:300}, SJ:{x:200,y:480}, VG:{x:350,y:500},
  HX:{x:480,y:440}, ZF:{x:580,y:360},
};

function getNodeColor(id, step) {
  if (!step) return { border:'rgba(123,47,247,0.3)', bg:'rgba(123,47,247,0.08)', text:'#fff' };
  if (step.sorted.includes(id) && id !== step.processing) return { border:'rgba(0,255,136,0.5)', bg:'rgba(0,255,136,0.1)', text:'#00FF88' };
  if (id === step.processing) return { border:'rgba(255,215,0,0.8)', bg:'rgba(255,215,0,0.15)', text:'#FFD700', glow:'0 0 20px rgba(255,215,0,0.5)' };
  if (step.newly_ready?.includes(id)) return { border:'rgba(0,245,255,0.7)', bg:'rgba(0,245,255,0.1)', text:'#00F5FF', glow:'0 0 15px rgba(0,245,255,0.3)' };
  if (step.ready?.includes(id)) return { border:'rgba(0,245,255,0.4)', bg:'rgba(0,245,255,0.06)', text:'#00F5FF' };
  return { border:'rgba(123,47,247,0.25)', bg:'rgba(123,47,247,0.05)', text:'rgba(255,255,255,0.6)' };
}

function getEdgeColor(from, to, step) {
  if (!step) return { stroke: 'rgba(255,255,255,0.08)', w: 1 };
  if (from === step.processing) return { stroke: 'rgba(255,215,0,0.6)', w: 2 };
  if (step.sorted.includes(from) && step.sorted.includes(to)) return { stroke: 'rgba(0,255,136,0.25)', w: 1.5 };
  return { stroke: 'rgba(255,255,255,0.06)', w: 1 };
}

export default function LevelTwo() {
  const navigate = useNavigate();
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1400);
  const [logs, setLogs] = useState([TOPO_STEPS[0].log]);
  const timerRef = useRef(null);
  const termRef = useRef(null);

  const step = TOPO_STEPS[stepIdx];

  const goTo = useCallback((idx) => {
    if (idx < 0 || idx >= TOPO_STEPS.length) return;
    setStepIdx(idx);
    if (idx > 0) setLogs(prev => [...prev.slice(-30), TOPO_STEPS[idx].log]);
  }, []);

  const next = useCallback(() => {
    setStepIdx(prev => {
      const n = Math.min(prev + 1, TOPO_STEPS.length - 1);
      if (n !== prev) setLogs(l => [...l.slice(-30), TOPO_STEPS[n].log]);
      return n;
    });
  }, []);

  useEffect(() => {
    if (!playing) { clearTimeout(timerRef.current); return; }
    if (stepIdx >= TOPO_STEPS.length - 1) { setPlaying(false); return; }
    timerRef.current = setTimeout(next, speed);
    return () => clearTimeout(timerRef.current);
  }, [playing, stepIdx, speed, next]);

  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
  }, [logs]);

  const progress = ((stepIdx + 1) / TOPO_STEPS.length) * 100;

  const SortedChip = ({ id }) => (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      style={{
        padding: '5px 10px', borderRadius: 6,
        border: '1px solid rgba(0,255,136,0.4)',
        background: 'rgba(0,255,136,0.07)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
        minWidth: 40,
      }}
    >
      <span style={{ fontFamily: "'Orbitron', monospace", fontSize: 11, fontWeight: 700, color: '#00FF88' }}>{id}</span>
      <span style={{ fontSize: 9, color: 'rgba(0,255,136,0.5)' }}>{STATION_VALUES[id]}</span>
    </motion.div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <Navbar />

      <section style={{ position: 'relative', zIndex: 2, padding: '100px 48px 40px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '6px 20px', borderRadius: 30, marginBottom: 20,
            border: '1px solid rgba(123,47,247,0.5)',
            background: 'rgba(123,47,247,0.04)',
            fontFamily: "'Orbitron', monospace", fontSize: 10, letterSpacing: 5, color: '#7B2FF7',
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#7B2FF7', display: 'inline-block', boxShadow: '0 0 6px #7B2FF7' }} />
            LEVEL 2 — DEPENDENCY RESOLUTION
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#7B2FF7', display: 'inline-block', boxShadow: '0 0 6px #7B2FF7' }} />
          </div>

          <h1 style={{
            fontFamily: "'Orbitron', monospace", fontWeight: 900, lineHeight: 1.1,
            fontSize: 'clamp(22px, 4vw, 48px)', marginBottom: 16,
            background: 'linear-gradient(135deg, #fff 0%, #7B2FF7 40%, #FF4D9D 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            Topological Sort<br />Dependency Network
          </h1>

          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', maxWidth: 580, margin: '0 auto 24px', lineHeight: 1.7 }}>
            Using the recovered station order from Level 1, resolve all inter-station dependencies via Kahn's BFS topological sort algorithm to determine the correct synchronization activation sequence.
          </p>

          <div style={{
            display: 'inline-block', fontFamily: "'Orbitron', monospace", fontSize: 10,
            letterSpacing: 3, padding: '8px 20px', borderRadius: 6, marginBottom: 8,
            background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.2)', color: '#00F5FF',
          }}>
            ✓ SORTED INPUT FROM LEVEL 1: {SORTED_ORDER.join(' → ')}
          </div>
        </motion.div>
      </section>

      {/* Main visualizer */}
      <section style={{ position: 'relative', zIndex: 2, padding: '0 48px 40px', maxWidth: 1100, margin: '0 auto' }}>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16, justifyContent: 'center' }}>
          {[
            { label: 'Step', val: `${stepIdx + 1}/${TOPO_STEPS.length}`, color: '#7B2FF7' },
            { label: 'Sorted', val: step.sorted.length + '/14', color: '#00FF88' },
            { label: 'Processing', val: step.processing || '—', color: '#FFD700' },
            { label: 'Algorithm', val: "KAHN'S", color: '#FF4D9D' },
          ].map(s => (
            <div key={s.label} style={{
              flex: 1, minWidth: 110, maxWidth: 170, padding: '12px 14px', borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(0,0,0,0.3)',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 18, fontWeight: 900, color: s.color, textShadow: `0 0 15px ${s.color}50` }}>{s.val}</div>
              <div style={{ fontSize: 9, letterSpacing: 2, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden', marginBottom: 14 }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, #7B2FF7, #FF4D9D)', transition: 'width 0.5s ease', boxShadow: '0 0 8px #7B2FF7' }} />
        </div>

        {/* Step label */}
        <div style={{ textAlign: 'center', fontFamily: "'Orbitron', monospace", fontSize: 11, letterSpacing: 4, color: '#7B2FF7', marginBottom: 14 }}>
          {step.label}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
          {[
            { label: '◀◀ FIRST', action: () => { setPlaying(false); goTo(0); setLogs([TOPO_STEPS[0].log]); } },
            { label: '◀ PREV', action: () => { setPlaying(false); goTo(stepIdx - 1); } },
            { label: playing ? '⏸ PAUSE' : '▶ PLAY', action: () => setPlaying(p => !p), color: playing ? '#FF4D9D' : '#7B2FF7' },
            { label: 'NEXT ▶', action: () => { setPlaying(false); next(); } },
            { label: 'LAST ▶▶', action: () => { setPlaying(false); goTo(TOPO_STEPS.length - 1); } },
          ].map(b => (
            <button key={b.label} onClick={b.action} style={{
              fontFamily: "'Orbitron', monospace", fontSize: 9, letterSpacing: 3,
              padding: '8px 16px', borderRadius: 6, border: `1px solid ${b.color || '#7B2FF7'}`,
              color: b.color || '#7B2FF7', background: 'transparent', cursor: 'pointer',
            }}>{b.label}</button>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: 2 }}>
            <span>SPEED</span>
            <select value={speed} onChange={e => setSpeed(Number(e.target.value))} style={{
              background: '#0a0f2a', border: '1px solid rgba(123,47,247,0.3)', color: '#7B2FF7',
              padding: '6px 8px', borderRadius: 4, fontSize: 9, fontFamily: "'Orbitron', monospace", cursor: 'pointer',
            }}>
              <option value={2500}>SLOW</option>
              <option value={1400}>NORMAL</option>
              <option value={700}>FAST</option>
            </select>
          </div>
        </div>

        {/* Graph SVG */}
        <div style={{
          background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(123,47,247,0.15)',
          borderRadius: 14, padding: 20, marginBottom: 12, overflow: 'hidden', position: 'relative',
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, #7B2FF7, transparent)' }} />
          <svg width="100%" viewBox="0 0 660 560" style={{ display: 'block' }}>
            <defs>
              <marker id="arrowPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="#7B2FF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
              <marker id="arrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
              <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="#00FF88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
              <marker id="arrowDim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>

            {/* Edges */}
            {EDGES.map((e, i) => {
              const from = NODE_POSITIONS[e.from];
              const to = NODE_POSITIONS[e.to];
              if (!from || !to) return null;
              const ec = getEdgeColor(e.from, e.to, step);
              const isActive = e.from === step.processing;
              const isDone = step.sorted.includes(e.from) && step.sorted.includes(e.to);
              const markerId = isActive ? 'arrowGold' : isDone ? 'arrowGreen' : 'arrowDim';

              // Compute points with node radius offset
              const R = 24;
              const dx = to.x - from.x; const dy = to.y - from.y;
              const dist = Math.sqrt(dx*dx + dy*dy);
              const nx = dx/dist; const ny = dy/dist;
              const x1 = from.x + nx*R; const y1 = from.y + ny*R;
              const x2 = to.x - nx*(R+4); const y2 = to.y - ny*(R+4);

              return (
                <g key={i}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke={ec.stroke} strokeWidth={ec.w}
                    markerEnd={`url(#${markerId})`}
                    style={{ transition: 'all 0.4s' }}
                  />
                  {/* Weight label */}
                  <text
                    x={(x1+x2)/2} y={(y1+y2)/2 - 5}
                    textAnchor="middle"
                    style={{ fontFamily: "'Orbitron', monospace", fontSize: 9 }}
                    fill={isActive ? 'rgba(255,215,0,0.8)' : isDone ? 'rgba(0,255,136,0.35)' : 'rgba(255,255,255,0.15)'}
                  >
                    {e.w}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {SORTED_ORDER.map(id => {
              const pos = NODE_POSITIONS[id];
              if (!pos) return null;
              const nc = getNodeColor(id, step);
              const isProcessing = id === step.processing;

              return (
                <g key={id} style={{ transition: 'all 0.4s' }}>
                  {isProcessing && (
                    <circle cx={pos.x} cy={pos.y} r={32}
                      fill="none" stroke="rgba(255,215,0,0.3)" strokeWidth={2}
                      style={{ animation: 'pulse 1s ease infinite' }}
                    />
                  )}
                  <circle cx={pos.x} cy={pos.y} r={22}
                    fill={nc.bg} stroke={nc.border} strokeWidth={isProcessing ? 2 : 1}
                    style={{ transition: 'all 0.4s', filter: nc.glow ? `drop-shadow(${nc.glow})` : 'none' }}
                  />
                  <text x={pos.x} y={pos.y - 4} textAnchor="middle" dominantBaseline="middle"
                    style={{ fontFamily: "'Orbitron', monospace", fontSize: 11, fontWeight: 700, fill: nc.text, transition: 'all 0.4s' }}>
                    {id}
                  </text>
                  <text x={pos.x} y={pos.y + 9} textAnchor="middle"
                    style={{ fontSize: 8, fill: 'rgba(255,255,255,0.35)' }}>
                    {STATION_VALUES[id]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Description */}
        <div style={{
          padding: '12px 16px', borderRadius: 10, marginBottom: 12,
          border: '1px solid rgba(123,47,247,0.15)', background: 'rgba(0,0,0,0.25)',
          fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7,
        }}>
          <span style={{ fontFamily: "'Orbitron', monospace", fontSize: 10, letterSpacing: 3, color: '#7B2FF7' }}>// ANALYSIS  </span>
          {step.desc}
        </div>

        {/* Sorted output so far */}
        <div style={{
          padding: '14px 16px', borderRadius: 10, marginBottom: 12,
          border: '1px solid rgba(0,255,136,0.15)', background: 'rgba(0,255,136,0.02)',
        }}>
          <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 9, letterSpacing: 3, color: 'rgba(0,255,136,0.5)', marginBottom: 10 }}>
            // TOPOLOGICAL ORDER (SORTED SO FAR)
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {step.sorted.length > 0
              ? step.sorted.map(id => <SortedChip key={id} id={id} />)
              : <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>Queue initialized — processing begins...</span>
            }
          </div>
        </div>

        {/* Terminal */}
        <div ref={termRef} style={{
          background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(123,47,247,0.1)',
          borderRadius: 10, padding: '12px 14px', maxHeight: 140, overflowY: 'auto',
          fontFamily: 'monospace', fontSize: 12, lineHeight: 1.8,
        }}>
          {logs.map((log, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, opacity: i < logs.length - 5 ? 0.4 : 1 }}>
              <span style={{ color: log.t === 'prompt' ? '#7B2FF7' : log.t === 'err' ? '#FF4D9D' : '#00FF88', flexShrink: 0 }}>{log.p}</span>
              <span style={{ color: 'rgba(255,255,255,0.6)' }}>{log.c}</span>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 14, justifyContent: 'center' }}>
          {[
            { color: '#FFD700', label: 'Currently Processing' },
            { color: '#00F5FF', label: 'Ready (in-degree 0)' },
            { color: '#00FF88', label: 'Sorted / Complete' },
            { color: 'rgba(255,255,255,0.25)', label: 'Waiting' },
          ].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: l.color }} />
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: 1 }}>{l.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Back button */}
      <div style={{ textAlign: 'center', paddingBottom: 40, position: 'relative', zIndex: 2 }}>
        <motion.button
          onClick={() => navigate('/')}
          style={{
            fontFamily: "'Orbitron', monospace", fontSize: 11, letterSpacing: 4,
            padding: '12px 32px', borderRadius: 6, cursor: 'pointer',
            border: '1px solid rgba(0,245,255,0.3)', color: '#00F5FF',
            background: 'transparent',
          }}
          whileHover={{ backgroundColor: 'rgba(0,245,255,0.06)', boxShadow: '0 0 30px rgba(0,245,255,0.2)' }}
        >
          ← BACK TO LEVEL 1
        </motion.button>
      </div>

      <Footer />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
      `}</style>
    </motion.div>
  );
}
