import { useState, useEffect } from 'react';
import { LOADING_MESSAGES } from '../data/stationData';

export function useLoader() {
  const [pct, setPct] = useState(0);
  const [statusMsg, setStatusMsg] = useState(LOADING_MESSAGES[0]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;

    const tick = () => {
      if (current >= 100) {
        setTimeout(() => setDone(true), 400);
        return;
      }
      const increment = Math.random() * 4 + 1;
      current = Math.min(current + increment, 100);
      setPct(Math.floor(current));
      const msgIdx = Math.min(Math.floor(current / 13), LOADING_MESSAGES.length - 1);
      setStatusMsg(LOADING_MESSAGES[msgIdx]);
      setTimeout(tick, 60);
    };

    const timer = setTimeout(tick, 100);
    return () => clearTimeout(timer);
  }, []);

  return { pct, statusMsg, done };
}
