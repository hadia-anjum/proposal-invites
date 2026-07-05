import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_22e70e9a59.mp3?filename=romantic-piano-114420.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = (e) => {
    e.stopPropagation();
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 1 }}
      className="fixed bottom-6 right-6 z-[9000]"
      onHoverStart={() => setIsExpanded(true)}
      onHoverEnd={() => setIsExpanded(false)}
    >
      {/* Outer glow when playing */}
      {isPlaying && (
        <motion.div 
          className="absolute inset-0 bg-[var(--color-text-pink)] rounded-full blur-xl opacity-20"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      <motion.div 
        layout
        className={`relative bg-white/90 backdrop-blur-xl border border-[var(--color-blush-dark)]/40 shadow-[0_10px_40px_rgba(240,168,182,0.2)] overflow-hidden ${isExpanded ? 'rounded-2xl p-4 w-72' : 'rounded-full p-2 w-auto'}`}
        style={{ cursor: 'none' }}
      >
        <div className="flex items-center gap-3">
          {/* Spinning Vinyl Record Art */}
          <motion.div 
            layout 
            className={`flex-shrink-0 relative flex items-center justify-center bg-gray-900 rounded-full shadow-inner ${isExpanded ? 'w-12 h-12' : 'w-10 h-10'}`}
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          >
            {/* Vinyl grooves */}
            <div className="absolute inset-1 rounded-full border border-gray-700/50"></div>
            <div className="absolute inset-2 rounded-full border border-gray-700/50"></div>
            {/* Center label */}
            <div className="w-4 h-4 rounded-full bg-[var(--color-text-pink)] flex items-center justify-center shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
              <div className="w-1 h-1 rounded-full bg-black"></div>
            </div>
            
            {/* Shine effect on vinyl */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 to-transparent"></div>
          </motion.div>
          
          {/* Song Info (Only visible when expanded) */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="flex-grow min-w-0"
              >
                <p className="font-body text-[13px] font-semibold text-[var(--color-text-dark)] truncate">Perfect</p>
                <p className="font-body text-[10px] text-[var(--color-text-light)] truncate tracking-wider uppercase">Ed Sheeran</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center gap-3 pr-2">
            <button 
              onClick={togglePlay}
              className="w-9 h-9 flex items-center justify-center bg-gradient-to-br from-[var(--color-text-pink)] to-[#d68b9a] text-white rounded-full hover:scale-105 transition-transform shadow-md"
            >
              {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
            </button>
            
            {isExpanded && (
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[var(--color-text-light)] hover:text-[var(--color-text-pink)] transition-colors"
              >
                <SkipForward size={18} />
              </motion.button>
            )}
          </div>
        </div>
        
        {/* Progress bar */}
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full h-1.5 bg-gray-100 rounded-full mt-4 overflow-hidden shadow-inner"
          >
            <div className="h-full bg-gradient-to-r from-[var(--color-blush-dark)] to-[var(--color-text-pink)] w-1/3 rounded-full relative">
              {isPlaying && (
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              )}
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default AudioPlayer;
