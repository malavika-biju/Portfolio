import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const About = () => {
  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">About Me</h2>

        <div className={styles.aboutContent}>
          <div className={styles.textContent}>
            <p>
              I am a final-year Bachelor of Computer Applications (BCA) student from Kerala, deeply interested in backend and full-stack development. My journey in technology began with a curiosity about how things work on the internet, which quickly evolved into a passion for writing clean, efficient code.
            </p>
            <p>
              Throughout my academic journey, I have gained hands-on experience working with modern web technologies including <strong>Python, Django, HTML, CSS, and JavaScript</strong>. I thrive on the challenge of bridging the gap between elegant frontend interfaces and robust backend architectures.
            </p>
            <p>
              I am highly motivated by the prospect of building real-world software solutions that solve meaningful problems. Whether it's developing complete booking systems or dynamic college portals, I focus on delivering seamless user experiences and maintainable code structural integrity.
            </p>
          </div>
          <div className={styles.imageContainer}>
            <div className={styles.imageWrapper}>
              {/* Riya-style decorations */}
              <div className={`${styles.decoration} ${styles.decor1}`}>×</div>
              <div className={`${styles.decoration} ${styles.decor2}`}>+</div>
              <div className={`${styles.decoration} ${styles.decor3}`}>×</div>
              <div className={`${styles.decoration} ${styles.decor4}`}>+</div>
              
              <img 
                src="/assets/about-image.png" 
                alt="Developer Creature" 
                className={styles.aboutImage}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
