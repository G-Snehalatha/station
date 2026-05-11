import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Problem', href: '#problem' },
  { label: 'Solution', href: '#solutionSection' },
  { label: 'Level 2', href: '#nextLevel' },
];

function scrollToSection(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Navbar() {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-12 h-16 md:px-6"
      style={{
        background: 'rgba(5,8,22,0.85)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(0,245,255,0.12)',
      }}
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-[10px] font-orbitron text-[13px] font-bold tracking-[3px] text-cyan"
        style={{ textShadow: '0 0 20px #00F5FF' }}>
        <span
          className="w-2 h-2 bg-cyan rounded-full animate-blink"
          style={{ boxShadow: '0 0 8px #00F5FF' }}
        />
        STATION.SYS
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-9 md:gap-4">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} onClick={() => scrollToSection(item.href)}>
            {item.label}
          </NavLink>
        ))}
        <div
          className="hidden md:hidden font-orbitron text-[10px] tracking-[3px] px-[18px] py-[6px] rounded-[20px]"
          style={{
            border: '1px solid rgba(123,47,247,0.6)',
            color: 'rgba(123,47,247,0.9)',
            boxShadow: '0 0 15px rgba(123,47,247,0.25), inset 0 0 10px rgba(123,47,247,0.05)',
          }}
        >
          GROUP 31
        </div>
        <div
          className="font-orbitron text-[10px] tracking-[3px] px-[18px] py-[6px] rounded-[20px]"
          style={{
            border: '1px solid rgba(123,47,247,0.6)',
            color: 'rgba(123,47,247,0.9)',
            boxShadow: '0 0 15px rgba(123,47,247,0.25), inset 0 0 10px rgba(123,47,247,0.05)',
          }}
        >
          GROUP 31
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative text-[11px] tracking-[2px] text-white/50 uppercase cursor-none transition-colors duration-250 hover:text-cyan bg-transparent border-none font-space group"
    >
      {children}
      <span
        className="absolute -bottom-1 left-0 right-0 h-px bg-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left"
      />
    </button>
  );
}
