import { forwardRef } from 'react';

const MatrixCanvas = forwardRef(({ active }, ref) => {
  return (
    <canvas
      ref={ref}
      className="fixed inset-0 pointer-events-none transition-opacity duration-500"
      style={{
        zIndex: 89999,
        opacity: active ? 0.25 : 0,
      }}
    />
  );
});

MatrixCanvas.displayName = 'MatrixCanvas';
export default MatrixCanvas;
