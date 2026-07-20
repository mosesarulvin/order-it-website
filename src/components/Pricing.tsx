import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import styles from './Pricing.module.css';

const pricingPlans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for small cafes testing the waters.',
    features: ['Up to 50 orders/month', 'Basic Menu Management', 'QR Code Generation', 'Community Support'],
    isPopular: false,
    btnText: 'Get Started',
    btnClass: 'btn-secondary'
  },
  {
    name: 'Pro',
    price: '₹999',
    period: '/month',
    description: 'For growing restaurants that need more power.',
    features: ['Unlimited Orders', 'Real-time Kitchen Kanban', 'Coupons & Promos', 'Walk-In POS', 'Priority Support'],
    isPopular: true,
    btnText: 'Start Free Trial',
    btnClass: 'btn-primary'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Pricing = () => {
  return (
    <section id="pricing" className={`container ${styles.pricingSection}`}>
      <div className={styles.sectionHeader}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Simple, transparent <span className="text-gradient">pricing</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={styles.sectionDesc}
        >
          No hidden fees. Cancel anytime.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className={styles.pricingGrid}
      >
        {pricingPlans.map((plan, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`glass-panel ${styles.pricingCard} ${plan.isPopular ? styles.popular : ''}`}
          >
            {plan.isPopular && <div className={styles.popularBadge}>Most Popular</div>}
            <h3 className={styles.planName}>{plan.name}</h3>
            <div className={styles.priceContainer}>
              <span className={styles.price}>{plan.price}</span>
              {plan.period && <span className={styles.period}>{plan.period}</span>}
            </div>
            <p className={styles.planDesc}>{plan.description}</p>

            <ul className={styles.featureList}>
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  <Check size={18} className={styles.checkIcon} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <a href="https://order-it-eta.vercel.app/register" target="_blank" rel="noopener noreferrer" className={`${plan.btnClass} ${styles.actionBtn}`} style={{ display: 'block', textAlign: 'center', textDecoration: 'none', width: '100%' }}>
              {plan.btnText}
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Pricing;
