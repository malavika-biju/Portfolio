import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ChevronRight } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.container}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.greeting}>Hello, I'm</span>
          <h1 className={styles.name}>Malavika Biju</h1>
          <h2 className={styles.title}>
            Full-Stack Web Developer <br />
            <span className={styles.accent}>Python • Django • JavaScript</span> <br />
            BCA Final-Year Student
          </h2>
          <p className={styles.description}>
            A final-year BCA student from Kerala, passionate about web development and building real-world software solutions. I specialize in crafting clean, responsive interfaces and robust backends.
          </p>
          
          <div className={styles.buttonGroup}>
            <Link to="projects" smooth={true} duration={500} offset={-80}>
              <button className={styles.primaryBtn}>
                View Projects <ChevronRight size={18} />
              </button>
            </Link>
            <Link to="contact" smooth={true} duration={500} offset={-80}>
              <button className={styles.secondaryBtn}>
                Contact Me
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative Elements */}
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>
    </section>
  );
};

export default Hero;
