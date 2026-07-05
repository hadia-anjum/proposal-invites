import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

const HeartbeatEffect = () => {
  const [scrollPulsing, setScrollPulsing] = useState(false);

  useEffect(() => {
    let scrollTimeout;

    const handleScroll = () => {
      setScrollPulsing(true);
      
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setScrollPulsing(false);
      }, 500); // Stop pulsing 500ms after scrolling stops
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-[8000] pointer-events-none opacity-50 flex items-center gap-3">
      <motion.div
        animate={{
          scale: scrollPulsing ? [1, 1.3, 1, 1.2, 1] : [1, 1.05, 1],
        }}
        transition={{
          duration: scrollPulsing ? 0.8 : 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="text-[var(--color-text-pink)] drop-shadow-[0_0_10px_rgba(240,168,182,0.8)]"
      >
        <Heart size={20} fill="currentColor" />
      </motion.div>
      
      {/* Optional tiny text that appears on scroll */}
      <motion.span 
        animate={{ opacity: scrollPulsing ? 0.8 : 0 }}
        transition={{ duration: 0.3 }}
        className="font-script text-[var(--color-text-pink)] text-lg"
      >
        beats for you
      </motion.span>
    </div>
  );
};

export default HeartbeatEffect;
