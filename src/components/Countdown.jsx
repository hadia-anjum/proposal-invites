import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Countdown = () => {
  // Let's set a target date 7 days from now for the demo
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 14,
    minutes: 36,
    seconds: 58
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    targetDate.setHours(targetDate.getHours() + 14);
    targetDate.setMinutes(targetDate.getMinutes() + 36);
    targetDate.setSeconds(targetDate.getSeconds() + 58);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds }
  ];

  return (
    <section style={{
      padding: '5rem 5%',
      backgroundColor: 'var(--color-ivory)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      <motion.h2 
        className="h2-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: '3rem' }}
      >
        The Big Question Is Coming In
      </motion.h2>

      <div style={{
        display: 'flex',
        gap: '2rem',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {timeBlocks.map((block, index) => (
          <motion.div
            key={block.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'var(--color-white)',
              padding: '2rem',
              borderRadius: '20px',
              minWidth: '120px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
              border: '1px solid rgba(248, 221, 227, 0.5)'
            }}
          >
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '3rem',
              color: 'var(--color-text-pink)',
              lineHeight: 1
            }}>
              {block.value.toString().padStart(2, '0')}
            </span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              color: 'var(--color-text-light)',
              marginTop: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              {block.label}
            </span>
            <div style={{ marginTop: '1rem', color: 'var(--color-text-pink)', fontSize: '0.8rem' }}>♥</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Countdown;
