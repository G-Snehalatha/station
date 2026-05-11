import { useMousePosition } from '../../hooks/useMousePosition';

export default function MouseGlow() {
  const { position } = useMousePosition();

  return (
    <div
      style={{
        position: 'fixed',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
        transform: 'translate(-50%, -50%)',
        left: position.x,
        top: position.y,
        transition: 'all 0.15s ease',
      }}
    />
  );
}
