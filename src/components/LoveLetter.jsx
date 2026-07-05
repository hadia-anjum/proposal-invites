import { motion } from 'framer-motion';

const LoveLetter = () => {
  return (
    <section style={{
      padding: '8rem 5%',
      backgroundColor: 'var(--color-ivory)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      {/* Decorative floral background */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '-10%',
        width: '60%',
        height: '60%',
        backgroundImage: 'url(/floral_aesthetic_1783187244689.png)',
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        opacity: 0.8,
        zIndex: 0,
        pointerEvents: 'none',
        transform: 'rotate(15deg)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        left: '-10%',
        width: '60%',
        height: '60%',
        backgroundImage: 'url(/floral_aesthetic_1783187244689.png)',
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        opacity: 0.8,
        zIndex: 0,
        pointerEvents: 'none',
        transform: 'rotate(-165deg)'
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '800px',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '5rem 4rem',
          boxShadow: '0 10px 50px rgba(240, 168, 182, 0.15)',
          textAlign: 'center'
        }}
      >
        <h2 className="font-script tracking-wide" style={{ fontSize: '4.5rem', color: 'var(--color-text-pink)', marginBottom: '2rem' }}>
          My Beautiful Soulmate,
        </h2>
        
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '1rem',
          lineHeight: 2.2,
          color: 'var(--color-text-light)',
          fontWeight: 400
        }}>
          <p style={{ marginBottom: '1.5rem' }}>
            From the very first moment our eyes met, I knew there was something profoundly different about you. It wasn't just the way your smile lit up the room, or the gentle sound of your laugh—it was a deep, unexplainable feeling in my soul that whispered, "Finally, I've found my home." 
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            Every passing day with you has been a beautiful revelation. You have taught me how to love deeply, without conditions, and without fear. In your arms, the chaotic world fades away into a soft, quiet peace. You are my safe haven, my biggest inspiration, and my most cherished dream come true. 
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            I have loved you through the quiet mornings, the loud adventures, and every mundane moment in between. I want to spend the rest of my life making sure you feel just how incredibly special, beautiful, and adored you are.
          </p>
          <p style={{ fontStyle: 'italic', color: 'var(--color-text-pink)' }}>
            This isn't just a proposal. It is a promise. A promise to choose you, today, tomorrow, and for all the eternities to come.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default LoveLetter;
