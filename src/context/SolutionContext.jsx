import { createContext, useContext, useState } from 'react';

const SolutionContext = createContext(null);

export function SolutionProvider({ children }) {
  const [revealed, setRevealed] = useState(false);

  const revealSolution = () => {
    if (revealed) return;
    setRevealed(true);
  };

  return (
    <SolutionContext.Provider value={{ revealed, revealSolution }}>
      {children}
    </SolutionContext.Provider>
  );
}

export function useSolution() {
  const ctx = useContext(SolutionContext);
  if (!ctx) throw new Error('useSolution must be used within SolutionProvider');
  return ctx;
}
