import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section style={{
      height: '100vh',
      width: '100%',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 5%',
      overflow: 'hidden',
      backgroundColor: '#FFFFFF'
    }}>
      {/* Background Image Setup */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url(/floral_aesthetic_1783187244689.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        zIndex: 1
      }}>
        {/* Soft overlay to fade into white like the reference */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.7) 60%, rgba(255,255,255,1) 100%)'
        }} />
      </div>

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', textAlign: 'center', marginTop: '-10vh' }}>
        <motion.h1 
          className="font-heading uppercase tracking-[4px]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ marginBottom: '20px', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 300, color: 'var(--color-text-dark)', lineHeight: 1.1 }}
        >
          He's Planning<br/>Something Special
        </motion.h1>
        
        <motion.p
          className="font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{
            fontSize: '1rem',
            lineHeight: 1.8,
            color: 'var(--color-text-light)',
            marginBottom: '40px',
            maxWidth: '500px',
            margin: '0 auto 40px auto',
            fontWeight: 400
          }}
        >
          Every love story is written in the stars, but ours is my absolute favorite. Prepare your heart for a beautiful surprise, filled with endless love and a question that will change everything.
        </motion.p>
      </div>
      
      {/* Down arrow indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          cursor: 'pointer'
        }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-dark)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
          <polyline points="6 9 12 15 18 9"></polyline>
          <polyline points="6 13 12 19 18 13"></polyline>
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;
