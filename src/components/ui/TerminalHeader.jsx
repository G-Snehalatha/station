export default function TerminalHeader({ title }) {
  return (
    <div className="flex items-center gap-3 mb-7 pb-4 border-b border-white/[0.06]">
      <div className="w-[11px] h-[11px] rounded-full" style={{ background: '#ff5f57' }} />
      <div className="w-[11px] h-[11px] rounded-full" style={{ background: '#ffbd2e' }} />
      <div className="w-[11px] h-[11px] rounded-full" style={{ background: '#28c840' }} />
      <div className="ml-2 font-orbitron text-[10px] tracking-[3px] text-white/40">
        {title}
      </div>
    </div>
  );
}
