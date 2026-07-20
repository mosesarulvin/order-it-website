import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight, QrCode } from 'lucide-react';
import styles from './Hero.module.css';

const MagneticButton = ({ children, href, className }: { children: React.ReactNode, href: string, className: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouse = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.2);
    y.set((clientY - centerY) * 0.2);
  };

  return (
    <motion.a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.a>
  );
};

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ clientX, clientY, currentTarget }: ReactMouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <section 
      className={styles.heroWrapper}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className={styles.ambientGlow}
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, var(--accent-glow), transparent 40%)`
        }}
      />
      <div className={`container ${styles.heroSection}`}>
        <div className={styles.heroContent}>
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.badge}
        >
          <span className={styles.badgePulse}></span>
          Now supporting Real-time Kitchen Ops
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={styles.title}
        >
          Turn Walk-Ins into <br />
          <span className={`text-gradient ${styles.shimmerText}`}>Loyal Customers</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={styles.subtitle}
        >
          The ultimate QR-code ordering platform for cafes and small restaurants.
          No app downloads. No hardware required. Just scan and order.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={styles.ctaGroup}
        >
          <MagneticButton href="https://order-it-eta.vercel.app/register" className={`btn-primary ${styles.btnLarge}`}>
            Get Started Free <ArrowRight size={20} />
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className={styles.heroVisual}
      >
        <div className={`glass-panel ${styles.mockupContainer}`}>
          <div className={styles.mockupHeader}>
            <div className={styles.mockupDots}>
              <span></span><span></span><span></span>
            </div>
            <div className={styles.mockupUrl}>order-it.com/your-cafe</div>
          </div>
          <div className={styles.mockupBody}>
            <div className={styles.qrContainer}>
              <QrCode size={120} className={styles.qrIcon} />
              <div className={styles.scannerLine}></div>
            </div>
            <h2 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Scan to Order</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Table 4 • Central Cafe</p>
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  );
};

export default Hero;
