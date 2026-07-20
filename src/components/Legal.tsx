import { ArrowLeft } from 'lucide-react';
import styles from './Legal.module.css';

interface LegalProps {
  pageType: 'privacy' | 'terms' | 'cookies';
  onBack: () => void;
}

const Legal = ({ pageType, onBack }: LegalProps) => {
  const content = {
    privacy: {
      title: 'Privacy Policy',
      text: 'Last updated: July 2026\n\nAt Order-It, we take your privacy seriously. We collect minimal information required to process your orders and improve our service. We do not sell your personal data to third parties. Customer profiles created via phone numbers are strictly used for order tracking and shop-specific loyalty programs.'
    },
    terms: {
      title: 'Terms of Service',
      text: 'Last updated: July 2026\n\nBy using Order-It, you agree to abide by our terms. The platform is provided "as-is". Shop owners are responsible for fulfilling orders placed through the platform. Order-It acts solely as a technology provider connecting cafes with their walk-in customers.'
    },
    cookies: {
      title: 'Cookie Policy',
      text: 'Last updated: July 2026\n\nWe use essential cookies to keep you logged in and to store your cart state (localStorage). We do not use tracking or advertising cookies on the customer-facing order menus.'
    }
  };

  const { title, text } = content[pageType];

  return (
    <div className={styles.legalContainer}>
      <div className="container">
        <button onClick={onBack} className={styles.backBtn}>
          <ArrowLeft size={20} /> Back to Home
        </button>
        <div className={styles.contentBox}>
          <h1>{title}</h1>
          <div className={styles.textContent}>
            {text.split('\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legal;
