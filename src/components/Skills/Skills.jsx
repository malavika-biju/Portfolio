import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Database, Wrench } from 'lucide-react';
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: 'Programming',
    icon: <Code2 size={24} />,
    skills: ['Python', 'Java', 'JavaScript']
  },
  {
    title: 'Web Development',
    icon: <Globe size={24} />,
    skills: ['HTML5', 'CSS3', 'React', 'Django']
  },
  {
    title: 'Database',
    icon: <Database size={24} />,
    skills: ['MySQL', 'SQLite']
  },
  {
    title: 'Tools',
    icon: <Wrench size={24} />,
    skills: ['Git', 'VS Code', 'GitHub']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">Technical Skills</h2>
      
      <motion.div 
        className={styles.skillsGrid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skillCategories.map((category, index) => (
          <motion.div key={index} className={styles.skillCard} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                {category.icon}
              </div>
              <h3>{category.title}</h3>
            </div>
            <div className={styles.skillsList}>
              {category.skills.map((skill, idx) => (
                <span key={idx} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
