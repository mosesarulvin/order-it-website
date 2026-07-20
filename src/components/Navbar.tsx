import { useState } from 'react';
import { Menu, X, Sun, Moon, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  currentPage?: 'home' | 'privacy' | 'terms' | 'cookies';
  setCurrentPage?: (page: 'home' | 'privacy' | 'terms' | 'cookies') => void;
}

const Navbar = ({ currentPage = 'home', setCurrentPage }: NavbarProps = {}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (currentPage !== 'home' && setCurrentPage) {
      e.preventDefault();
      setCurrentPage('home');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    closeMenu();
  };

  const cycleTheme = () => {
    if (theme === 'system') setTheme('light');
    else if (theme === 'light') setTheme('dark');
    else setTheme('system');
  };

  const getThemeIcon = () => {
    if (theme === 'system') return <Monitor size={20} />;
    if (theme === 'light') return <Sun size={20} />;
    return <Moon size={20} />;
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <span className="text-gradient">Order</span>-It
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          <a href="#features" onClick={(e) => handleNavClick(e, 'features')}>Features</a>
          <a href="#how-it-works" onClick={(e) => handleNavClick(e, 'how-it-works')}>How it Works</a>
          <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')}>Pricing</a>
          <a href="#faq" onClick={(e) => handleNavClick(e, 'faq')}>FAQ</a>

          <button
            onClick={cycleTheme}
            className={styles.themeToggle}
            aria-label="Toggle Theme"
            title={`Current theme: ${theme}`}
          >
            {getThemeIcon()}
          </button>

          <a href="https://order-it-eta.vercel.app/register" target="_blank" rel="noopener noreferrer" className="btn-primary">Get Started</a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className={styles.mobileToggle}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.mobileNav}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container">
              <nav className={styles.mobileNavLinks}>
                <a href="#features" onClick={(e) => handleNavClick(e, 'features')}>Features</a>
                <a href="#how-it-works" onClick={(e) => handleNavClick(e, 'how-it-works')}>How it Works</a>
                <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')}>Pricing</a>
                <a href="#faq" onClick={(e) => handleNavClick(e, 'faq')}>FAQ</a>
                <a href="https://order-it-eta.vercel.app/register" target="_blank" rel="noopener noreferrer" className={`btn-primary ${styles.mobileBtn}`} onClick={closeMenu}>
                  Get Started
                </a>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
