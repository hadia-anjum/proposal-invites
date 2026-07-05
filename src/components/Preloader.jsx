import { motion } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[99999] flex flex-col justify-center items-center bg-white"
    >
      {/* Light, airy floral background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-80 z-0"
        style={{
          backgroundImage: 'url(/floral_aesthetic_1783187244689.png)',
        }}
      ></div>

      {/* Very soft white overlay to ensure text readability while keeping it bright */}
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-0"></div>

      {/* Content Container */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-10 py-16 max-w-[90%] md:max-w-[600px]"
      >
        <motion.h2 
          className="font-heading uppercase tracking-[4px]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--color-text-dark)', lineHeight: 1.2, marginBottom: '3rem', fontWeight: 300 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          A Special<br/>Surprise Awaits...
        </motion.h2>
        
        <motion.button
          onClick={onComplete}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group overflow-hidden rounded-sm font-body font-medium uppercase tracking-[3px] text-[10px] px-12 py-4 text-white transition-all duration-300"
          style={{ backgroundColor: 'var(--color-blush-dark)' }}
        >
          <span className="relative z-10 flex items-center gap-2">
            Open My Surprise <span>→</span>
          </span>
          
          {/* Subtle hover overlay */}
          <span className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Preloader;
