import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import CustomCursor from './components/CustomCursor';
import AudioPlayer from './components/AudioPlayer';
import BackgroundEffects from './components/BackgroundEffects';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import FeaturesGrid from './components/FeaturesGrid';
import PolaroidGallery from './components/PolaroidGallery';
import LoveLetter from './components/LoveLetter';
import TimeCapsule from './components/TimeCapsule';
import TheProposal from './components/TheProposal';

import CinematicIntro from './components/CinematicIntro';
import FloatingNotes from './components/FloatingNotes';
import HeartbeatEffect from './components/HeartbeatEffect';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [showPreloader, setShowPreloader] = useState(false);

  return (
    <>
      <CustomCursor />
      <BackgroundEffects />
      <FloatingNotes />
      <HeartbeatEffect />
      
      <AnimatePresence>
        {showIntro && (
          <CinematicIntro onComplete={() => {
            setShowIntro(false);
            setShowPreloader(true);
          }} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPreloader && (
          <Preloader onComplete={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>
      
      <AudioPlayer />

      <main style={{ position: 'relative', zIndex: 1, backgroundColor: 'var(--color-ivory)' }}>
        <Hero />
        <Countdown />
        <FeaturesGrid />
        <LoveLetter />
        <PolaroidGallery />
        <TimeCapsule />
        <TheProposal />
      </main>
    </>
  );
}

export default App;
