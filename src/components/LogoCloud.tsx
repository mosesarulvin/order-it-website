import { motion } from 'framer-motion';
import { Coffee, Pizza, Croissant, UtensilsCrossed, Wine, Martini } from 'lucide-react';
import styles from './LogoCloud.module.css';

const LogoCloud = () => {
  const logos = [
    { icon: <Coffee size={24} />, name: 'Central Perk' },
    { icon: <Pizza size={24} />, name: 'Slice Heaven' },
    { icon: <Croissant size={24} />, name: 'Le Petit Bakery' },
    { icon: <UtensilsCrossed size={24} />, name: 'Bistro 44' },
    { icon: <Wine size={24} />, name: 'The Vineyard' },
    { icon: <Martini size={24} />, name: 'Neon Lounge' },
  ];

  return (
    <section className={styles.cloudSection}>
      <div className={`container ${styles.container}`}>
        <p className={styles.label}>Trusted by 50+ modern cafes and quick-service restaurants</p>
        
        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeContent}>
            {/* Double the array for seamless scrolling */}
            {[...logos, ...logos].map((logo, index) => (
              <motion.div 
                key={index} 
                className={styles.logoItem}
                whileHover={{ scale: 1.05, opacity: 1 }}
              >
                {logo.icon}
                <span className={styles.logoName}>{logo.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
