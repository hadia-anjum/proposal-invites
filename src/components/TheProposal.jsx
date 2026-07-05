import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const TheProposal = () => {
  const [answeredYes, setAnsweredYes] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);

  const noPhrases = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;("
  ];

  const handleNoHover = () => {
    if (answeredYes) return;
    
    // Move the button to a random position within limits
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    
    setNoButtonPosition({ x, y });
    setNoCount((prev) => Math.min(prev + 1, noPhrases.length - 1));
  };

  const handleYesClick = () => {
    setAnsweredYes(true);
    
    // Trigger confetti explosion
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  return (
    <section style={{
      padding: '8rem 5%',
      backgroundColor: 'var(--color-ivory)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <AnimatePresence mode="wait">
        {!answeredYes ? (
          <motion.div
            key="question"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
            style={{ width: '100%', maxWidth: '800px', zIndex: 10 }}
          >
            <motion.h2 
              className="text-script"
              style={{ fontSize: '4rem', color: 'var(--color-text-pink)', marginBottom: '1rem' }}
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
            >
              The Question
            </motion.h2>
            
            <motion.h1
              className="h2-title"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.3, marginBottom: '4rem' }}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Will you make me the happiest person alive and be my <span className="text-script" style={{ fontSize: '1.2em', color: 'var(--color-text-pink)' }}>forever?</span>
            </motion.h1>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '2rem',
              flexWrap: 'wrap',
              minHeight: '200px'
            }}>
              <motion.button
                onClick={handleYesClick}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-blush-dark)',
                  border: '2px solid rgba(255,255,255,0.8)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  boxShadow: '0 10px 30px rgba(209, 124, 138, 0.2)',
                  zIndex: 20
                }}
              >
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: 'var(--color-text-pink)' }}>
                  YES
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--color-text-dark)', marginTop: '0.5rem' }}>
                  A million times YES!
                </span>
              </motion.button>

              <motion.button
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                animate={{
                  x: noButtonPosition.x,
                  y: noButtonPosition.y,
                  scale: Math.max(0.6, 1 - (noCount * 0.05))
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--color-text-pink)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  zIndex: 10
                }}
              >
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--color-text-pink)', padding: '0 20px', lineHeight: 1.2 }}>
                  {noPhrases[noCount]}
                </span>
                {noCount === 0 && (
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--color-text-light)', marginTop: '1rem' }}>
                    (But I know it's yes)
                  </span>
                )}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring' }}
            style={{ zIndex: 10 }}
          >
            <h1 className="text-script" style={{ fontSize: '6rem', color: 'var(--color-text-pink)', marginBottom: '1rem' }}>
              She Said Yes!
            </h1>
            <p className="h2-title" style={{ fontSize: '1.5rem' }}>
              Let the forever begin. ❤️
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{
        marginTop: '8rem',
        paddingTop: '2rem',
        borderTop: '1px solid rgba(209, 124, 138, 0.2)',
        width: '100%',
        maxWidth: '400px',
        opacity: 0.7
      }}>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem' }}>
          Made with ♥ just for you
        </p>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', marginTop: '5px' }}>
          By Hadiva Studio
        </p>
      </div>
    </section>
  );
};

export default TheProposal;
