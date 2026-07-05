import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const CinematicIntro = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Sequence the cinematic texts
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 1000));
      setStep(1); // Hadiva Studio
      await new Promise(r => setTimeout(r, 2500));
      setStep(2); // A Love Story
      await new Promise(r => setTimeout(r, 3000));
      setStep(3); // Starring
      await new Promise(r => setTimeout(r, 3500));
      setStep(4); // Coming soon
      await new Promise(r => setTimeout(r, 4000));
      setStep(5); // Fade to black completely
      await new Promise(r => setTimeout(r, 1500));
      onComplete();
    };
    sequence();
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[999999] flex flex-col justify-center items-center bg-[#050505] overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: step === 5 ? 0 : 1 }}
      transition={{ duration: 1.5, ease: 'easeInOut' }}
    >
      {/* Cinematic very slow zoom in background */}
      <motion.div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-screen"
        initial={{ scale: 1 }}
        animate={{ scale: 1.2 }}
        transition={{ duration: 15, ease: 'linear' }}
        style={{ backgroundImage: 'url(https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png)', backgroundSize: 'cover' }}
      />
      
      {/* Ambient slow moving glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full blur-[100px] opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(240,168,182,1) 0%, rgba(0,0,0,0) 70%)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Cinematic Letterbox (Top & Bottom Bars) */}
      <motion.div className="absolute top-0 left-0 w-full bg-black z-10" initial={{ height: '12vh' }} animate={{ height: step === 5 ? '0vh' : '12vh' }} transition={{ duration: 1.5, ease: 'easeInOut' }} />
      <motion.div className="absolute bottom-0 left-0 w-full bg-black z-10" initial={{ height: '12vh' }} animate={{ height: step === 5 ? '0vh' : '12vh' }} transition={{ duration: 1.5, ease: 'easeInOut' }} />

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="presents"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="text-center relative z-20"
          >
            <p className="font-body tracking-[10px] uppercase text-xs md:text-sm font-light text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F0A8B6] to-[#D4AF37] animate-pulse">
              Hadiva Studio Presents
            </p>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="story"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="text-center relative z-20"
          >
            <h1 className="font-heading text-white text-4xl md:text-6xl font-light tracking-[8px] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              A Love Story
            </h1>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="starring"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="text-center flex flex-col items-center gap-8 relative z-20"
          >
            <p className="font-body text-[#888888] tracking-[6px] uppercase text-[10px] md:text-xs">
              Starring
            </p>
            <div className="flex items-center gap-6 text-white">
              <span className="font-heading text-4xl md:text-7xl font-light tracking-widest uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">Ahmed</span>
              <motion.span 
                className="font-script text-[var(--color-text-pink)] text-5xl md:text-7xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ♡
              </motion.span>
              <span className="font-heading text-4xl md:text-7xl font-light tracking-widest uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">Fatima</span>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="coming-soon"
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="text-center max-w-3xl px-6 relative z-20"
          >
            <p className="font-body text-[#888888] tracking-[5px] uppercase text-[10px] md:text-xs mb-8">
              Coming Soon...
            </p>
            <h2 className="font-heading text-white text-3xl md:text-5xl font-light leading-[1.4] tracking-[3px] drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              The Most Important Question<br/>Of Their Lives
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CinematicIntro;
