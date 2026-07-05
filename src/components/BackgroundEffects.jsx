import { useEffect, useState } from 'react';

const BackgroundEffects = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate random hearts periodically
    const interval = setInterval(() => {
      setHearts(prev => {
        // Keep a max of 20 hearts at a time
        const newHearts = prev.length > 20 ? prev.slice(1) : [...prev];
        newHearts.push({
          id: Math.random(),
          left: `${Math.random() * 100}%`,
          size: Math.random() * 20 + 10, // 10px to 30px
          animationDuration: `${Math.random() * 5 + 5}s`, // 5s to 10s
        });
        return newHearts;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: 0,
      overflow: 'hidden'
    }}>
      {hearts.map(heart => (
        <div
          key={heart.id}
          style={{
            position: 'absolute',
            bottom: '-50px',
            left: heart.left,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            background: 'radial-gradient(circle, rgba(248,221,227,0.8) 0%, rgba(253,241,244,0) 70%)',
            animation: `float-up ${heart.animationDuration} linear forwards`,
          }}
        >
          {/* Simple heart shape using SVG */}
          <svg viewBox="0 0 32 32" fill="rgba(209, 124, 138, 0.4)">
            <path d="M16,28.261c0,0-14-7.926-14-17.046c0-9.356,13.159-10.399,14-0.454c0.841-9.945,14-8.902,14,0.454 C30,20.335,16,28.261,16,28.261z"/>
          </svg>
        </div>
      ))}
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) scale(1) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-120vh) scale(1.5) rotate(45deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default BackgroundEffects;
