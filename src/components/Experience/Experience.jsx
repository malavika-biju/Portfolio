import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building } from 'lucide-react';
import styles from './Experience.module.css';

const experiences = [
  {
    role: 'ERP Development Trainee',
    company: 'Oxive Solutions',
    duration: 'May 2026 – Jun 2026',
    responsibilities: [
      'Developed and enhanced Vendor Master modules using ASP.NET and C#.',
      'Wrote SQL Server queries and stored procedures.',
      'Implemented CRUD operations and audit logging.',
      'Participated in debugging, testing, and documentation.',
      'Gained exposure to enterprise workflows and business applications.'
    ]
  },
  {
    role: 'Web Development Intern',
    company: 'Oasis Infobyte',
    duration: 'Dec 2025 – Jan 2026',
    responsibilities: [
      'Built responsive web applications using HTML, CSS, JavaScript, and backend technologies.',
      'Performed debugging and testing to deliver zero-defect projects; awarded Star Performer for quality.',
      'Used Git for version control and communicated progress clearly to stakeholders.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section-container">
      <div className="section-header">
        <span className="section-label">Career</span>
        <h2 className="section-title">Experience</h2>
      </div>
      
      <div className={styles.experienceGrid}>
        {experiences.map((exp, index) => (
          <motion.div 
            key={index}
            className={styles.experienceCard}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className={styles.cardHeader}>
              <div className={styles.companyIcon}>
                {index === 0 ? <Building size={24} /> : <Briefcase size={24} />}
              </div>
              <div className={styles.headerInfo}>
                <h3 className={styles.role}>{exp.role}</h3>
                <div className={styles.companyMeta}>
                  <span className={styles.company}>{exp.company}</span>
                  <span className={styles.duration}>{exp.duration}</span>
                </div>
              </div>
            </div>
            <ul className={styles.responsibilities}>
              {exp.responsibilities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
