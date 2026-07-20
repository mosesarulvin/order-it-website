import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Owner, The Brew Story',
    content: 'Order-It completely changed how we handle weekend rushes. The real-time kitchen board is a lifesaver, and our customers love not having to wait to order.',
    avatar: 'https://ui-avatars.com/api/?name=Rahul+Sharma&background=0D8ABC&color=fff'
  },
  {
    name: 'Priya Desai',
    role: 'Manager, Spice Route',
    content: 'We dropped our expensive POS subscription for Order-It. The coupon system alone has brought back so many of our regular customers.',
    avatar: 'https://ui-avatars.com/api/?name=Priya+Desai&background=F7941D&color=fff'
  },
  {
    name: 'Amit Patel',
    role: 'Founder, Cafe 99',
    content: 'Setup took literally 10 minutes. Added my menu, printed the QR code, and we were taking orders. The analytics dashboard is brilliant.',
    avatar: 'https://ui-avatars.com/api/?name=Amit+Patel&background=3F51B5&color=fff'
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
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
};

const Testimonials = () => {
  return (
    <section className={`container ${styles.testimonialSection}`}>
      <div className={styles.sectionHeader}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Loved by <span className="text-gradient">Cafe Owners</span>
        </motion.h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className={styles.testimonialGrid}
      >
        {testimonials.map((test, index) => (
          <motion.div key={index} variants={itemVariants} className={`glass-panel ${styles.testimonialCard}`}>
            <div className={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={16} fill="var(--accent-primary)" color="var(--accent-primary)" />
              ))}
            </div>
            <p className={styles.content}>"{test.content}"</p>
            <div className={styles.author}>
              <img src={test.avatar} alt={test.name} className={styles.avatar} />
              <div className={styles.authorInfo}>
                <h4>{test.name}</h4>
                <span>{test.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;
