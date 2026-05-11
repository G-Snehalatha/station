import { useMousePosition } from '../../hooks/useMousePosition';

export default function CustomCursor() {
  const { position, ringPosition } = useMousePosition();

  return (
    <>
      {/* Dot cursor */}
      <div
        style={{
          position: 'fixed',
          width: '10px',
          height: '10px',
          background: '#00F5FF',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          left: position.x,
          top: position.y,
          boxShadow: '0 0 12px #00F5FF, 0 0 24px rgba(0,245,255,0.5)',
          transition: 'width 0.12s, height 0.12s',
        }}
      />
      {/* Ring cursor */}
      <div
        style={{
          position: 'fixed',
          width: '32px',
          height: '32px',
          border: '1px solid rgba(0,245,255,0.35)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: 'translate(-50%, -50%)',
          left: ringPosition.x,
          top: ringPosition.y,
          transition: 'transform 0.06s ease',
        }}
      />
    </>
  );
}
