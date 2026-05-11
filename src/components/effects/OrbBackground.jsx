export default function OrbBackground() {
  return (
    <>
      <div
        className="fixed rounded-full pointer-events-none animate-orbf"
        style={{
          width: '500px',
          height: '500px',
          background: 'rgba(123,47,247,0.12)',
          top: '-100px',
          right: '-150px',
          filter: 'blur(100px)',
          zIndex: 0,
        }}
      />
      <div
        className="fixed rounded-full pointer-events-none animate-orbfR"
        style={{
          width: '350px',
          height: '350px',
          background: 'rgba(0,245,255,0.08)',
          bottom: '-80px',
          left: '-80px',
          filter: 'blur(100px)',
          zIndex: 0,
        }}
      />
      <div
        className="fixed rounded-full pointer-events-none animate-orbfS"
        style={{
          width: '250px',
          height: '250px',
          background: 'rgba(255,77,157,0.07)',
          top: '45%',
          left: '45%',
          filter: 'blur(100px)',
          zIndex: 0,
        }}
      />
    </>
  );
}
