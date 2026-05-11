export default function SolTitle({ children }) {
  return (
    <div className="flex items-center gap-3 font-orbitron text-[13px] tracking-[4px] text-cyan mb-6">
      <span
        className="flex-1 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.3))' }}
      />
      {children}
      <span
        className="flex-1 h-px"
        style={{ background: 'linear-gradient(90deg, rgba(0,245,255,0.3), transparent)' }}
      />
    </div>
  );
}
