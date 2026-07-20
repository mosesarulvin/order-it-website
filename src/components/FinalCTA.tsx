import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './FinalCTA.module.css';

const FinalCTA = () => {
  return (
    <section className={`container ${styles.ctaSection}`}>
      <motion.div
        className={`glass-panel ${styles.ctaCard}`}
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
      >
        <div className={styles.glowBg}></div>
        <div className={styles.content}>
          <h2 className={styles.title}>
            Ready to modernize your <span className="text-gradient">cafe?</span>
          </h2>
          <p className={styles.desc}>
            Join hundreds of food businesses that have increased table turnover and boosted customer satisfaction with Order-It.
          </p>
          <div className={styles.actionGroup}>
            <a href="https://order-it-eta.vercel.app/register" target="_blank" rel="noopener noreferrer" className={`btn-primary ${styles.btnLarge}`}>
              Start Your Free Trial <ArrowRight size={20} />
            </a>
            <p className={styles.subtext}>No credit card required. Setup in 10 minutes.</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default FinalCTA;
