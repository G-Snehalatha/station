export default function Footer() {
  return (
    <footer
      className="relative z-[2] flex items-center justify-between flex-wrap gap-4 px-12 py-10 md:flex-col md:text-center md:px-5 md:py-6"
      style={{
        background: 'rgba(0,0,0,0.5)',
        borderTop: '1px solid rgba(0,245,255,0.08)',
      }}
    >
      <div className="font-orbitron text-[12px] tracking-[3px] text-cyan"
        style={{ textShadow: '0 0 10px rgba(0,245,255,0.4)' }}>
        STATION.SYS
      </div>
      <div className="text-[12px] text-white/30 tracking-[1px] text-center">
        Station Ordering &amp; Disorder Analysis — Level 1 &nbsp;|&nbsp; Technical Challenge Platform
      </div>
      <div className="font-orbitron text-[11px] tracking-[2px]" style={{ color: 'rgba(123,47,247,0.7)' }}>
        GROUP NO: 31
      </div>
    </footer>
  );
}
