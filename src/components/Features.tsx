import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import React from 'react';
import { ChefHat, Smartphone, Store, Tags } from 'lucide-react';
import styles from './Features.module.css';

const featuresData = [
  {
    title: 'QR Code Ordering',
    description: 'Customers scan and order from their table without waiting for staff.',
    icon: <Smartphone size={32} />,
    span: 2,
    gradient: 'var(--gradient-accent)'
  },
  {
    title: 'Real-time Kitchen Kanban',
    description: 'Orders flow instantly to the kitchen display. Track prep times and manage flow.',
    icon: <ChefHat size={32} />,
    span: 2,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    title: 'Walk-In POS',
    description: 'Staff can easily take orders for walk-in customers.',
    icon: <Store size={32} />,
    span: 2,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },
  {
    title: 'Coupons & Promos',
    description: 'Reward loyal customers with dynamic discount codes.',
    icon: <Tags size={32} />,
    span: 2,
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

import { useRef } from 'react';

const TiltCard = ({ feature }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });
  const rectRef = useRef<DOMRect | null>(null);

  const rotateX = useMotionTemplate`${mouseYSpring}deg`;
  const rotateY = useMotionTemplate`${mouseXSpring}deg`;

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rectRef.current) {
      rectRef.current = e.currentTarget.getBoundingClientRect();
    }
    const width = rectRef.current.width;
    const height = rectRef.current.height;
    const mouseX = e.clientX - rectRef.current.left;
    const mouseY = e.clientY - rectRef.current.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct * 10);
    y.set(yPct * -10);
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      variants={itemVariants}
      className={`glass-panel ${styles.bentoCard}`}
      style={{
        gridColumn: `span ${feature.span}`,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className={styles.iconWrapper} 
        style={{ background: feature.gradient, transform: "translateZ(30px)" }}
      >
        {feature.icon}
      </div>
      <div className={styles.textContent} style={{ transform: "translateZ(20px)" }}>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
      </div>
    </motion.div>
  );
};

const Features = () => {
  return (
    <section id="features" className={`container ${styles.featuresSection}`}>
      <div className={styles.sectionHeader}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Everything you need to <span className="text-gradient">run your cafe</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={styles.sectionDesc}
        >
          Replace clunky hardware and expensive subscriptions with a modern, all-in-one platform.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className={styles.bentoGrid}
      >
        {featuresData.map((feature, index) => (
          <TiltCard key={index} feature={feature} />
        ))}
      </motion.div>
    </section>
  );
};

export default Features;
