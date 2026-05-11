import { useState, useEffect, useRef } from 'react';

export function useCounter(target, duration = 1600, trigger = true) {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!trigger) return;

    let current = 0;
    const step = Math.ceil(target / 40);
    const delay = Math.floor(duration / 40);

    intervalRef.current = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) {
        clearInterval(intervalRef.current);
      }
    }, delay);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [target, duration, trigger]);

  return count;
}
