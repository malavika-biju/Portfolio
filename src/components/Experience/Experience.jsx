import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import styles from './Experience.module.css';

const Experience = () => {
  return (
    <section id="experience" className="section-container">
      <h2 className="section-title">Experience</h2>
      
      <div className={styles.timeline}>
        <motion.div 
          className={styles.timelineItem}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.timelineDot}>
            <Briefcase size={20} />
          </div>
          <div className={styles.timelineContent}>
            <div className={styles.timelineHeader}>
              <h3 className={styles.role}>Web Development Intern</h3>
              <span className={styles.company}>Oasis Infobyte</span>
            </div>
            <ul className={styles.responsibilities}>
              <li>Developed and maintained responsive web pages conforming to modern design standards.</li>
              <li>Implemented interactive forms and UI components to enhance user engagement.</li>
              <li>Utilized HTML, CSS, and JavaScript to build accessible and dynamic front-end interfaces.</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
