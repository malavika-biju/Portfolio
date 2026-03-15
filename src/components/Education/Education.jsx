import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import styles from './Education.module.css';

const Education = () => {
  return (
    <section id="education" className="section-container">
      <h2 className="section-title">Education & Certifications</h2>
      
      <div className={styles.eduContainer}>
        <motion.div 
          className={styles.eduCard}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <GraduationCap size={28} />
            </div>
            <div>
              <h3 className={styles.degree}>Bachelor of Computer Applications (BCA)</h3>
              <p className={styles.institution}>Santhigiri College of Computer Sciences</p>
            </div>
          </div>
          <div className={styles.gradeContainer}>
            <span className={styles.gradeLabel}>CGPA</span>
            <span className={styles.gradeValue}>7.43</span>
          </div>
        </motion.div>

        <motion.div 
          className={styles.certList}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className={styles.certTitle}>Licenses & Certifications</h3>
          <div className={styles.certItem}>
            <Award className={styles.certIcon} size={24} />
            <div>
              <h4 className={styles.certName}>Cloud Computing</h4>
              <p className={styles.certOrg}>NPTEL (IIT Kharagpur)</p>
            </div>
          </div>
          <div className={styles.certItem}>
            <Award className={styles.certIcon} size={24} />
            <div>
              <h4 className={styles.certName}>Joy of Computing using Python</h4>
              <p className={styles.certOrg}>NPTEL (IIT Madras)</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
