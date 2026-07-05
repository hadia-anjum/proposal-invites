import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const FloatingNotes = () => {
  const [notes, setNotes] = useState([]);

  const messages = [
    "You're My Home",
    "♡",
    "Forever Begins Here",
    "♡",
    "I Choose You",
    "♡",
    "Always & Forever",
    "You are my favorite feeling",
    "My safe place",
    "Endless love"
  ];

  useEffect(() => {
    // Generate random notes
    const generatedNotes = messages.map((text, i) => ({
      id: i,
      text,
      x: Math.random() * 80 + 10, // 10% to 90% width
      y: Math.random() * 100, // starting position
      delay: Math.random() * 10,
      duration: Math.random() * 20 + 20, // 20s to 40s
      scale: Math.random() * 0.5 + 0.8, // 0.8 to 1.3
    }));
    setNotes(generatedNotes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[50] overflow-hidden">
      {notes.map((note) => (
        <motion.div
          key={note.id}
          className="absolute font-script text-[var(--color-text-pink)] opacity-0 whitespace-nowrap drop-shadow-[0_0_8px_rgba(240,168,182,0.4)]"
          style={{
            left: `${note.x}%`,
            top: `${note.y}%`,
            fontSize: `${note.scale * 2}rem`,
          }}
          animate={{
            y: ['0vh', '-120vh'], // Float up out of screen
            x: [0, Math.sin(note.id) * 60, 0], // Gentle sway
            opacity: [0, 0.4, 0], // Fade in and out (slightly more visible)
            rotate: [-5, 5, -5] // Gentle tilting
          }}
          transition={{
            y: {
              duration: note.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: note.delay,
            },
            x: {
              duration: note.duration / 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: note.delay,
            },
            opacity: {
              duration: note.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: note.delay,
            },
            rotate: {
              duration: note.duration / 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: note.delay,
            }
          }}
        >
          {note.text}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingNotes;
