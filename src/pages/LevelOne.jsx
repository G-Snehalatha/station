import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/hero/HeroSection';
import ProblemSection from '../components/problem/ProblemSection';
import SolutionPanel from '../components/solution/SolutionPanel';
import NextLevelSection from '../components/solution/NextLevelSection';
import { SolutionProvider } from '../context/SolutionContext';

export default function LevelOne() {
  return (
    <SolutionProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Navbar />
        <HeroSection />
        <ProblemSection />
        <SolutionPanel />
        <NextLevelSection />
        <Footer />
      </motion.div>
    </SolutionProvider>
  );
}
