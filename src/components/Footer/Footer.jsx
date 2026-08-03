import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Link } from 'react-scroll';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brand}>
            <span className={styles.logo}>Malavika.</span>
            <p>Building real-world software solutions.</p>
          </div>
          
          <Link to="home" smooth={true} duration={500} offset={-80} className={styles.scrollUp}>
            <ArrowUp size={24} />
          </Link>
        </div>
        
        <div className={styles.bottomSection}>
          <p>
            &copy; {new Date().getFullYear()} Malavika Biju. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Built with React + Vite + Framer Motion | Designed & Developed by Malavika Biju
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
