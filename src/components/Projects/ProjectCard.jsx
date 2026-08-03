import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import styles from './Projects.module.css';

const ProjectCard = ({ project, index = 0, isFeatured = false }) => {
  return (
    <motion.div 
      className={`${styles.projectCard} ${isFeatured ? styles.featuredCard : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className={styles.mockupContainer}>
        <div className={styles.mockupHeader}>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
        </div>
        <div className={styles.mockupImage}>
           {/* Placeholder for real screenshot */}
           <div className={styles.placeholderGradient}>
             <span>{project.title} Preview</span>
           </div>
        </div>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.projectHeader}>
          <div>
            {isFeatured && <span className={styles.featuredBadge}>Featured Project</span>}
            <h3 className={styles.projectTitle}>{project.title}</h3>
          </div>
          <div className={styles.projectLinks}>
            {project.githubRoute && (
              <a href={project.githubRoute} target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
                <Github size={20} />
              </a>
            )}
            {project.liveRoute && (
              <a href={project.liveRoute} target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>
        
        <p className={styles.projectDescription}>
          {project.description}
        </p>

        {isFeatured && project.features && (
          <ul className={styles.featuresList}>
            {project.features.map((feature, idx) => (
              <li key={idx}><CheckCircle2 size={16} /> {feature}</li>
            ))}
          </ul>
        )}
        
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
