import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import styles from './FAQ.module.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Do my customers need to download an app?",
      answer: "No, Order-It is entirely browser-based. Customers simply scan the QR code on their table using their phone's camera and the menu instantly opens in their browser."
    },
    {
      question: "Do I need to buy expensive POS hardware?",
      answer: "Not at all. You can run your entire kitchen operations and receive orders on any internet-connected device you already own, like a tablet, laptop, or even your smartphone."
    },
    {
      question: "Can I manage stock and ingredients?",
      answer: "Yes! Order-It includes a built-in stock management system. You can set low-stock thresholds and the system will automatically deduct inventory as orders are placed."
    },
    {
      question: "How do customers pay?",
      answer: "Customers can choose to pay via cash at the counter or use UPI directly. Our system helps your staff track which tables have paid and which are pending."
    },
    {
      question: "How long does setup take?",
      answer: "Setup takes less than 10 minutes. Just create an account, upload your menu items with prices, download your custom QR code, and print it for your tables!"
    }
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={`container ${styles.faqSection}`}>
      <div className={styles.sectionHeader}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Frequently Asked <span className="text-gradient">Questions</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={styles.sectionDesc}
        >
          Everything you need to know about setting up and running Order-It in your cafe.
        </motion.p>
      </div>

      <motion.div 
        className={styles.accordionContainer}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {faqs.map((faq, index) => (
          <div key={index} className={`${styles.accordionItem} ${openIndex === index ? styles.active : ''}`}>
            <button 
              className={styles.accordionHeader} 
              onClick={() => toggleAccordion(index)}
              aria-expanded={openIndex === index}
            >
              <span className={styles.question}>{faq.question}</span>
              <ChevronDown 
                size={20} 
                className={styles.icon} 
                style={{ transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0)' }}
              />
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={styles.accordionBody}
                >
                  <div className={styles.answer}>
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default FAQ;
