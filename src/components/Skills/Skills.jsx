import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layers, Database, Wrench, Cloud, CheckCircle2 } from 'lucide-react';
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: 'Languages',
    icon: <Code2 size={24} />,
    skills: ['Python', 'C#', 'JavaScript', 'SQL', 'PHP'],
    color: 'blue'
  },
  {
    title: 'Frameworks & Libraries',
    icon: <Layers size={24} />,
    skills: ['React.js', 'ASP.NET', 'Django', 'Framer Motion', 'Chart.js', 'REST APIs'],
    color: 'emerald'
  },
  {
    title: 'Databases',
    icon: <Database size={24} />,
    skills: ['SQL Server', 'MySQL', 'SQLite'],
    color: 'blue'
  },
  {
    title: 'Tools',
    icon: <Wrench size={24} />,
    skills: ['Git', 'GitHub', 'Visual Studio', 'Postman', 'Cursor', 'Claude Code'],
    color: 'emerald'
  },
  {
    title: 'Cloud & DevOps',
    icon: <Cloud size={24} />,
    skills: ['Cloud Computing', 'Netlify', 'CI/CD Basics'],
    color: 'blue'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label">Skills</span>
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I use to bring ideas to life.
        </p>
      </motion.div>

      <motion.div
        className={styles.skillsGrid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            className={`${styles.skillCard} ${styles[category.color]}`}
            variants={itemVariants}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
          >
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                {category.icon}
              </div>
              <h3 className={styles.cardTitle}>{category.title}</h3>
            </div>
            <div className={styles.skillsList}>
              {category.skills.map((skill, idx) => (
                <span key={idx} className={styles.skillTag}>
                  <CheckCircle2 size={14} className={styles.skillIcon} />
                  {skill}
                </span>
              ))}
            </div>
            <div className={styles.cardGlow}></div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
