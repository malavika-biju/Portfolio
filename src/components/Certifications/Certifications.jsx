import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';
import styles from './Certifications.module.css';

const certifications = [
  { company: 'AWS', title: 'AWS Certified Cloud Solutions Architect', inProgress: true },
  { company: 'Deloitte (Forage)', title: 'Data Analytics Job Simulation' },
  { company: 'NPTEL (IIT Madras)', title: 'The Joy of Computing using Python' },
  { company: 'NPTEL (IIT Kharagpur)', title: 'Cloud Computing' },
  { company: 'Technovalley Software', title: 'Cybersecurity Career Orientation' }
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-container">
      <div className="section-header">
        <span className="section-label">Achievements</span>
        <h2 className="section-title">Certifications</h2>
      </div>
      
      <div className={styles.certGrid}>
        {certifications.map((cert, index) => (
          <motion.div 
            key={index}
            className={styles.certBadge}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div className={styles.certIcon}>
              <Award size={24} />
            </div>
            <div className={styles.certInfo}>
              <span className={styles.company}>{cert.company}</span>
              <h4 className={styles.title}>{cert.title}</h4>
              <div className={styles.status} style={{ color: cert.inProgress ? 'var(--accent-color)' : undefined }}>
                <CheckCircle size={14} />
                <span>{cert.inProgress ? 'In Progress' : 'Completed'}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
