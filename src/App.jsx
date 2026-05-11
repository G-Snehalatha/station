import { BrowserRouter } from 'react-router-dom';
import CustomCursor from './components/effects/CustomCursor';
import MouseGlow from './components/effects/MouseGlow';
import CyberGrid from './components/effects/CyberGrid';
import OrbBackground from './components/effects/OrbBackground';
import LoadingScreen from './components/effects/LoadingScreen';
import AppRouter from './routes/AppRouter';

export default function App() {
  return (
    <BrowserRouter>
      {/* Global background effects */}
      <CyberGrid />
      <OrbBackground />
      <MouseGlow />
      <CustomCursor />
      <LoadingScreen />

      {/* Page content */}
      <AppRouter />
    </BrowserRouter>
  );
}
