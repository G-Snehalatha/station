import { motion, AnimatePresence } from 'framer-motion';
import { useSolution } from '../../context/SolutionContext';
import StepTracker from './StepTracker';
import TerminalLog from './TerminalLog';
import AsciiGrid from './AsciiGrid';
import BarChart from '../charts/BarChart';
import SortVisualization from './SortVisualization';
import MergeSortViz from './MergeSortViz';
import StatBars from '../charts/StatBars';
import InversionPanel from './InversionPanel';
import SolTitle from '../ui/SolTitle';

export default function SolutionPanel() {
  const { revealed } = useSolution();

  return (
    <div id="solutionSection">
      <AnimatePresence>
        {revealed && (
          <motion.div
            className="max-w-[1100px] mx-auto px-12 md:px-5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <StepTracker active={revealed} />
            <TerminalLog active={revealed} />

            <SolTitle>// STEP 1 — ASCII CONVERSION</SolTitle>
            <AsciiGrid />

            <SolTitle>// STEP 2 — SIGNAL VALUE DISTRIBUTION</SolTitle>
            <BarChart />

            <SolTitle>// STEP 3 — RESTORE ASCENDING ORDER</SolTitle>
            <SortVisualization />

            <SolTitle>// STEP 4 — MERGE SORT DIVIDE &amp; CONQUER</SolTitle>
            <MergeSortViz />

            <SolTitle>// STEP 5 — VALUE DISTRIBUTION (Sorted)</SolTitle>
            <StatBars />

            <SolTitle>// STEP 6 — INVERSION COUNT</SolTitle>
            <InversionPanel active={revealed} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
