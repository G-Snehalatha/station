export default function SectionHeader({ tag, title }) {
  return (
    <div className="text-center pt-20 px-12 mb-12">
      <div className="font-orbitron text-[10px] tracking-[5px] text-purple uppercase mb-3">
        {tag}
      </div>
      <h2 className="font-orbitron font-black mb-4 text-gradient-sec"
        style={{ fontSize: 'clamp(20px, 3vw, 38px)' }}>
        {title}
      </h2>
      <div
        className="w-20 h-[2px] mx-auto rounded"
        style={{
          background: 'linear-gradient(90deg, #00F5FF, #7B2FF7)',
          boxShadow: '0 0 10px #00F5FF',
        }}
      />
    </div>
  );
}
