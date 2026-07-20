import { motion } from 'framer-motion';
import { LayoutDashboard, PackageSearch, TrendingUp } from 'lucide-react';
import styles from './DashboardPreview.module.css';

const DashboardPreview = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
    {
      icon: <LayoutDashboard size={24} />,
      title: 'Kitchen Kanban',
      description: 'Drag and drop orders as they move from pending to ready in real-time.',
    },
    {
      icon: <PackageSearch size={24} />,
      title: 'Stock Management',
      description: 'Track inventory and get low-stock alerts before you run out of ingredients.',
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Sales Analytics',
      description: 'Monitor daily revenue, popular items, and total orders at a glance.',
    },
  ];

  return (
    <section className={`container ${styles.dashboardSection}`}>
      <div className={styles.content}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Powerful backend for <br />
          <span className="text-gradient">Cafe Management</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={styles.desc}
        >
          Order-It isn't just a menu. It's a complete operating system for your kitchen and staff.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className={styles.featureList}
        >
          {features.map((feat, index) => (
            <motion.div key={index} variants={itemVariants} className={styles.featureItem}>
              <div className={styles.iconBox}>{feat.icon}</div>
              <div>
                <h3 className={styles.featTitle}>{feat.title}</h3>
                <p className={styles.featDesc}>{feat.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
        whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className={styles.visualContainer}
      >
        <div className={`glass-panel ${styles.dashboardMockup}`}>
          <div className={styles.mockupHeader}>
            <div className={styles.dots}>
              <span></span><span></span><span></span>
            </div>
          </div>
          <div className={styles.mockupBody}>
            {/* Abstract Sidebar */}
            <div className={styles.sidebar}>
              <div className={styles.sidebarIcon}></div>
              <div className={`${styles.sidebarIcon} ${styles.active}`}></div>
              <div className={styles.sidebarIcon}></div>
            </div>
            {/* Kanban Area */}
            <div className={styles.mainArea}>
              <div className={styles.kanbanBoard}>
                <div className={styles.kanbanCol}>
                  <div className={styles.colHeader}>New</div>
                </div>
                <div className={styles.kanbanCol}>
                  <div className={styles.colHeader}>Prep</div>
                </div>
                <div className={styles.kanbanCol}>
                  <div className={styles.colHeader}>Ready</div>
                </div>
                
                {/* Animated Card representing live order flow */}
                <motion.div
                  className={`${styles.kanbanCard} ${styles.animatedCard}`}
                  animate={{
                    left:            ['calc(0% + 0.75rem)', 'calc(0% + 0.75rem)', 'calc(0% + 0.75rem)', 'calc(33.333% + 1.083rem)', 'calc(33.333% + 1.083rem)', 'calc(66.666% + 1.416rem)', 'calc(66.666% + 1.416rem)', 'calc(66.666% + 1.416rem)', 'calc(0% + 0.75rem)'],
                    borderLeftColor: ['#ff6b4a',            '#ff6b4a',            '#ff6b4a',            '#ffbd2e',                  '#ffbd2e',                  '#28c840',                  '#28c840',                  '#28c840',                  '#ff6b4a'],
                    opacity:         [0,                    1,                    1,                    1,                          1,                          1,                          1,                          0,                          0],
                    scale:           [0.9,                  1,                    1,                    1,                          1,                          1,                          1,                          0.9,                        0.9]
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    times:           [0,                    0.05,                 0.2,                  0.3,                        0.6,                        0.7,                        0.9,                        0.98,                       1],
                    ease: "easeInOut"
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default DashboardPreview;
