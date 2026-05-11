import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LevelOne from '../pages/LevelOne';
import LevelTwo from '../pages/LevelTwo';

export default function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LevelOne />} />
        <Route path="/level-2" element={<LevelTwo />} />
      </Routes>
    </AnimatePresence>
  );
}
