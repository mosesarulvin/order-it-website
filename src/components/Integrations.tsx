import { motion } from 'framer-motion';
import { CreditCard, Banknote, Printer, Smartphone } from 'lucide-react';
import styles from './Integrations.module.css';

const Integrations = () => {
  const integrations = [
    {
      icon: <Smartphone size={32} />,
      title: 'UPI & Wallets',
      desc: 'Customers pay seamlessly using their preferred UPI apps directly from the browser.'
    },
    {
      icon: <Banknote size={32} />,
      title: 'Cash Tracking',
      desc: 'Allow walk-in customers to order via QR and pay cash at the counter.'
    },
    {
      icon: <Printer size={32} />,
      title: 'KOT Printing',
      desc: 'Send orders instantly to your kitchen displays or thermal receipt printers.'
    },
    {
      icon: <CreditCard size={32} />,
      title: 'Card Payments',
      desc: 'Full support for standard debit and credit card gateways.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className={`container ${styles.integrationSection}`}>
      <div className={styles.sectionHeader}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Plays nicely with your <span className="text-gradient">workflow</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={styles.sectionDesc}
        >
          Built to integrate seamlessly with standard payment methods and kitchen operations.
        </motion.p>
      </div>

      <motion.div 
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {integrations.map((item, index) => (
          <motion.div key={index} variants={itemVariants} className={styles.integrationCard}>
            <div className={styles.iconBox}>{item.icon}</div>
            <h4 className={styles.title}>{item.title}</h4>
            <p className={styles.desc}>{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Integrations;
