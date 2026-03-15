import React from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import styles from './Projects.module.css';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      className={styles.projectCard}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      <div className={styles.cardContent}>
        <div className={styles.projectHeader}>
          <div>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <span className={styles.projectSubtitle}>{project.subtitle}</span>
          </div>
          <div className={styles.projectLinks}>
            <a href={project.githubRoute} target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
              <Github size={20} />
            </a>
          </div>
        </div>
        
        <p className={styles.projectDescription}>
          {project.description}
        </p>
        
        <div className={styles.techStack}>
          {project.techStack.map((tech, idx) => (
            <span key={idx} className={styles.techTag}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
