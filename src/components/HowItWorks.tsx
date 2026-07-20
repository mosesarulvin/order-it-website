import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';
import { QrCode, ScrollText, CheckCircle2 } from 'lucide-react';
import styles from './HowItWorks.module.css';

const steps = [
  {
    icon: <QrCode size={40} />,
    title: 'Customer Scans QR',
    description: 'No app required. The customer simply points their phone camera at the table QR code to open your digital menu.'
  },
  {
    icon: <ScrollText size={40} />,
    title: 'Browses & Orders',
    description: 'Beautiful, photo-rich menus with custom modifiers. The order goes straight to the kitchen instantly.'
  },
  {
    icon: <CheckCircle2 size={40} />,
    title: 'Kitchen Prepares',
    description: 'Your staff sees the order on the real-time Kanban board. Customers track their order status live.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const HowItWorks = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });

  return (
    <section id="how-it-works" className={styles.howSection} ref={ref}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            How it works in <span className="text-gradient">3 simple steps</span>
          </motion.h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className={styles.stepsGrid}
        >
          {/* Animated SVG Path connecting the steps vertically */}
          <svg className={styles.animatedPath} viewBox="0 0 10 1000" preserveAspectRatio="none">
            <motion.path
              d="M 5,0 L 5,1000"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="4"
              strokeDasharray="12, 12"
              style={{ pathLength: scrollYProgress, opacity: scrollYProgress }}
            />
          </svg>

          {steps.map((step, index) => (
            <motion.div key={index} variants={itemVariants} className={styles.stepCard}>
              <div className={styles.stepNumber}>0{index + 1}</div>
              <div className={styles.iconContainer}>
                <div className={styles.iconGlow}></div>
                {step.icon}
              </div>
              <div className={styles.textContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
