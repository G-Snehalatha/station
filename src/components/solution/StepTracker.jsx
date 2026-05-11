import { useState, useEffect } from 'react';

const STEPS = [
  { id: 1, label: 'ASCII Conversion', delay: 500 },
  { id: 2, label: 'Sort Order', delay: 1500 },
  { id: 3, label: 'Bar Chart', delay: 2500 },
  { id: 4, label: 'Merge Sort', delay: 3500 },
  { id: 5, label: 'Inversion Count', delay: 4500 },
];

export default function StepTracker({ active }) {
  const [doneSteps, setDoneSteps] = useState([]);

  useEffect(() => {
    if (!active) return;
    STEPS.forEach((step) => {
      const timer = setTimeout(() => {
        setDoneSteps((prev) => [...prev, step.id]);
      }, step.delay);
      return () => clearTimeout(timer);
    });
  }, [active]);

  return (
    <div className="flex items-center gap-0 mb-10">
      {STEPS.map((step, i) => {
        const done = doneSteps.includes(step.id);
        return (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-2 flex-1">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-orbitron text-[12px] font-bold transition-all duration-500"
                style={
                  done
                    ? {
                        border: '1px solid #00F5FF',
                        color: '#00F5FF',
                        background: 'rgba(0,245,255,0.08)',
                        boxShadow: '0 0 15px rgba(0,245,255,0.3)',
                      }
                    : {
                        border: '1px solid rgba(255,255,255,0.2)',
                        color: 'rgba(255,255,255,0.4)',
                        background: 'rgba(255,255,255,0.03)',
                      }
                }
              >
                {String(step.id).padStart(2, '0')}
              </div>
              <div className="text-[10px] text-white/35 tracking-[1px] text-center max-w-[70px]">
                {step.label}
              </div>
            </div>

            {i < STEPS.length - 1 && (
              <div
                className="flex-1 h-px transition-all duration-500 mb-6"
                style={
                  doneSteps.includes(step.id + 1)
                    ? {
                        background: 'linear-gradient(90deg, #00F5FF, #7B2FF7)',
                        boxShadow: '0 0 8px rgba(0,245,255,0.3)',
                      }
                    : { background: 'rgba(255,255,255,0.1)' }
                }
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
