import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Heart } from 'lucide-react';

const TimeCapsule = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleUnlock = (e) => {
    e.preventDefault();
    // Simple demo password
    if (password.toLowerCase() === 'forever') {
      setIsUnlocked(true);
      setError('');
    } else {
      setError('Incorrect password. Hint: forever');
    }
  };

  return (
    <section style={{
      padding: '5rem 5%',
      backgroundColor: 'var(--color-blush)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '60vh'
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '3rem',
        boxShadow: '0 20px 40px rgba(209, 124, 138, 0.15)',
        border: '1px solid rgba(255,255,255,0.8)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.div
              key="locked"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-text-pink)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                margin: '0 auto 2rem auto',
                color: 'white'
              }}>
                <Lock size={32} />
              </div>
              <h2 className="h2-title" style={{ marginBottom: '1rem' }}>
                Secret Time Capsule
              </h2>
              <p className="text-body" style={{ color: 'var(--color-text-light)', marginBottom: '2rem' }}>
                A message for our future. To be opened on our 1st anniversary.
              </p>
              
              <form onSubmit={handleUnlock} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <input 
                  type="password" 
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    padding: '1rem 1.5rem',
                    borderRadius: '50px',
                    border: '1px solid rgba(209, 124, 138, 0.3)',
                    width: '100%',
                    maxWidth: '300px',
                    fontSize: '1rem',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                    textAlign: 'center',
                    backgroundColor: 'rgba(255,255,255,0.9)'
                  }}
                />
                {error && <span style={{ color: 'red', fontSize: '0.8rem' }}>{error}</span>}
                <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                  Unlock Memory
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'rgba(209, 124, 138, 0.1)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                margin: '0 auto 1.5rem auto',
                color: 'var(--color-text-pink)'
              }}>
                <Unlock size={24} />
              </div>
              <h2 className="text-script" style={{ fontSize: '3rem', color: 'var(--color-text-pink)', marginBottom: '1rem' }}>
                My Dearest,
              </h2>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.1rem',
                lineHeight: 1.8,
                color: 'var(--color-text-dark)',
                textAlign: 'left',
                padding: '0 2rem'
              }}>
                <p style={{ marginBottom: '1rem' }}>
                  If you are reading this, it means we've made it to our first anniversary since this beautiful day. 
                  I wanted to capture this exact moment—the excitement, the love, and the nervousness of asking you the most important question of my life.
                </p>
                <p style={{ marginBottom: '1rem' }}>
                  You are my everything. Every day with you is a blessing, and I cannot wait to see what the future holds for us.
                  Thank you for saying yes, and thank you for being you.
                </p>
                <p style={{ fontStyle: 'italic', textAlign: 'right', marginTop: '2rem' }}>
                  Forever yours, <br/>
                  <Heart size={16} fill="var(--color-text-pink)" color="var(--color-text-pink)" style={{ marginTop: '10px' }}/>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default TimeCapsule;
