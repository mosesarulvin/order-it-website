import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import styles from './Comparison.module.css';

const Comparison = () => {
  const features = [
    { name: 'Upfront Hardware Costs', orderIt: 'Zero', legacy: 'High ($1000+)' },
    { name: 'Setup Time', orderIt: '10 Minutes', legacy: 'Weeks' },
    { name: 'Customer Ordering', orderIt: 'Self-Serve (QR)', legacy: 'Wait in Line' },
    { name: 'Kitchen Updates', orderIt: 'Real-time Kanban', legacy: 'Paper Tickets' },
    { name: 'Menu Updates', orderIt: 'Instant (Browser)', legacy: 'Manual Sync' },
    { name: 'Maintenance Fees', orderIt: 'Included', legacy: 'Extra Fees' },
  ];

  return (
    <section className={`container ${styles.comparisonSection}`}>
      <div className={styles.sectionHeader}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Why choose <span className="text-gradient">Order-It?</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={styles.sectionDesc}
        >
          See how we stack up against traditional, bulky POS systems.
        </motion.p>
      </div>

      <motion.div 
        className={styles.tableWrapper}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className={styles.tableGrid}>
          {/* Header Row */}
          <div className={`${styles.headerCell} ${styles.featureCol}`}>Feature</div>
          <div className={`${styles.headerCell} ${styles.highlightCol}`}>
            <span className="text-gradient">Order-It</span>
          </div>
          <div className={styles.headerCell}>Traditional POS</div>

          {/* Data Rows */}
          {features.map((feat, index) => (
            <div key={index} className={styles.row}>
              <div className={`${styles.cell} ${styles.featureCol}`}>{feat.name}</div>
              <div className={`${styles.cell} ${styles.highlightCol}`}>
                <CheckCircle2 size={18} className={styles.checkIcon} />
                <span>{feat.orderIt}</span>
              </div>
              <div className={styles.cell}>
                <XCircle size={18} className={styles.xIcon} />
                <span className={styles.legacyText}>{feat.legacy}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Comparison;
