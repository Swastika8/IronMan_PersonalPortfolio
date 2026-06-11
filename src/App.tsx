import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phase1ArmorBay } from './components/Phase1ArmorBay';
import { Phase2Hud } from './components/Phase2Hud';
import { playPowerUp, playSuccess } from './utils/audio';


type ViewPhase = 'armor-bay' | 'hud-dashboard';

export default function App() {
  const [phase, setPhase] = useState<ViewPhase>('armor-bay');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [flashActive, setFlashActive] = useState(false);
  const [highlightSection, setHighlightSection] = useState<string | undefined>(undefined);

  const handleActivation = (targetSection?: string) => {
    setIsTransitioning(true);
    setHighlightSection(targetSection);
    
    // Play power up sweep sound
    playPowerUp();

    // After reactor charge-up (approx 1.4s), trigger screen flash and switch phase
    setTimeout(() => {
      setFlashActive(true);
      setPhase('hud-dashboard');
      
      // Let HUD panel mount, then play confirmation sound
      setTimeout(() => {
        playSuccess();
      }, 100);

      // Fade out screen flash
      setTimeout(() => {
        setFlashActive(false);
        setIsTransitioning(false);
      }, 600);

    }, 1500);
  };

  const handleExitHud = () => {
    // Return back to armor bay view
    setPhase('armor-bay');
  };

  return (
    <div className="relative w-full h-screen bg-hud-dark overflow-hidden select-none">
      
      {/* Dynamic Views Rendering */}
      <div className="w-full h-full relative">
        <AnimatePresence mode="wait">
          {phase === 'armor-bay' && (
            <motion.div
              key="armor-bay-view"
              initial={{ opacity: 0 }}
              animate={isTransitioning ? {
                scale: 6,
                filter: 'brightness(3.5) blur(1px)',
                opacity: [1, 1, 0],
              } : { opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={isTransitioning ? {
                duration: 1.5,
                ease: [0.76, 0, 0.24, 1] // Stark industrial zoom curve
              } : { duration: 0.5 }}
              className="w-full h-full origin-[50%_46%]" // Centered around chest/reactor coordinates
            >
              <Phase1ArmorBay onActivate={handleActivation} />
            </motion.div>
          )}

          {phase === 'hud-dashboard' && (
            <motion.div
              key="hud-view"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full h-full"
            >
              <Phase2Hud 
                onExit={handleExitHud} 
                highlightedSection={highlightSection} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FULL-SCREEN CAMERA FLASH / TELEMETRY BOOT SEQUENCE */}
      <AnimatePresence>
        {flashActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-white z-50 flex items-center justify-center mix-blend-screen"
          >
            {/* Inner holographic core flash flare */}
            <div className="w-[500px] h-[500px] rounded-full bg-tech-cyan/85 filter blur-3xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tactical visual framework lines overlay (global ambient border lines) */}
      <div className="absolute inset-0 pointer-events-none border border-tech-cyan/5 z-40" />
    </div>
  );
}
