import { motion } from 'framer-motion';

const PolaroidGallery = () => {
  const polaroids = [
    {
      img: '/polaroid_1_1783186291533.png',
      title: 'First Met',
      subtitle: 'A sweet hello',
      rotation: -5,
      yOffset: 20
    },
    {
      img: '/polaroid_2_1783186346851.png',
      title: 'Fell in Love',
      subtitle: 'And the magic began ✨',
      rotation: 2,
      yOffset: -10
    },
    {
      img: '/polaroid_3_1783186363213.png',
      title: 'Still Falling',
      subtitle: 'Every single day',
      rotation: 6,
      yOffset: 30
    }
  ];

  return (
    <section style={{
      padding: '5rem 5% 8rem 5%',
      backgroundColor: 'var(--color-ivory)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Decorative floral accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url(/floral_aesthetic_1783187244689.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.05,
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      <motion.div style={{ position: 'relative', zIndex: 1 }}>
        <motion.h2 
          className="font-heading uppercase tracking-[4px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: '2.5rem', color: 'var(--color-text-dark)', marginBottom: '5px', fontWeight: 300 }}
        >
          Love Story
        </motion.h2>
        <motion.p
          className="font-body"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ marginBottom: '4rem', color: 'var(--color-text-light)', fontWeight: 300, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}
        >
          See what's new!
        </motion.p>
      </motion.div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '3rem',
        flexWrap: 'wrap',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        {polaroids.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50, rotate: 0 }}
            whileInView={{ opacity: 1, y: item.yOffset, rotate: item.rotation }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2, type: 'spring' }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10, y: 0 }}
            style={{
              backgroundColor: 'var(--color-white)',
              padding: '1rem 1rem 2.5rem 1rem',
              borderRadius: '2px',
              boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '300px',
              cursor: 'none',
              border: '1px solid #eee'
            }}
          >
            <div style={{
              width: '100%',
              height: '280px',
              backgroundImage: `url(${item.img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              marginBottom: '1rem',
              borderRadius: '2px',
              backgroundColor: '#f5f5f5' // fallback
            }} />
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.2rem',
              color: 'var(--color-text-dark)',
              marginBottom: '5px'
            }}>
              {item.title}
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              color: 'var(--color-text-light)'
            }}>
              {item.subtitle}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PolaroidGallery;
