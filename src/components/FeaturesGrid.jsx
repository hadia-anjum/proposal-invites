import { motion } from 'framer-motion';
import { Heart, Calendar, MapPin, Gift, Mail } from 'lucide-react';

const FeaturesGrid = () => {
  const features = [
    {
      icon: <Heart size={24} />,
      title: 'OUR MOMENT',
      subtitle: 'A beautiful story'
    },
    {
      icon: <Calendar size={24} />,
      title: 'THE PLAN',
      subtitle: 'All the details'
    },
    {
      icon: <MapPin size={24} />,
      title: 'THE PLACE',
      subtitle: 'Where it happens'
    },
    {
      icon: <Gift size={24} />,
      title: 'THE SURPRISE',
      subtitle: 'Get excited!'
    },
    {
      icon: <Mail size={24} />,
      title: 'YOUR REPLY',
      subtitle: 'I hope you say yes'
    }
  ];

  return (
    <section style={{
      padding: '4rem 5%',
      backgroundColor: 'var(--color-ivory)',
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '2rem',
        borderTop: '1px solid rgba(248, 221, 227, 0.5)',
        borderBottom: '1px solid rgba(248, 221, 227, 0.5)',
        padding: '3rem 0'
      }}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              flex: '1 1 150px'
            }}
          >
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-blush)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: 'var(--color-text-pink)',
              marginBottom: '1rem'
            }}>
              {feature.icon}
            </div>
            <h3 style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              fontWeight: '600',
              letterSpacing: '1px',
              marginBottom: '0.5rem',
              color: 'var(--color-text-dark)'
            }}>
              {feature.title}
            </h3>
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              color: 'var(--color-text-light)',
              fontStyle: 'italic'
            }}>
              {feature.subtitle}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesGrid;
