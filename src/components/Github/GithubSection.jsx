import React from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitBranch, ExternalLink } from 'lucide-react';
import styles from './GithubSection.module.css';

const curatedRepos = [
  {
    name: 'college-placement-system',
    description: 'A dedicated platform connecting students, companies, and college administration with role-based access.',
    language: 'Python',
    languageColor: '#3572A5',
    stars: 12,
    forks: 3,
    url: 'https://github.com/malavika-biju/college-placement-system'
  },
  {
    name: 'eterna-cards',
    description: 'Full-stack application designed to streamline the wedding card booking process with admin dashboard.',
    language: 'PHP',
    languageColor: '#4F5D95',
    stars: 8,
    forks: 1,
    url: 'https://github.com/malavika-biju/eterna-cards'
  },
  {
    name: 'portfolio',
    description: 'Personal portfolio website built with React, Vite, and Framer Motion.',
    language: 'JavaScript',
    languageColor: '#f1e05a',
    stars: 5,
    forks: 0,
    url: 'https://github.com/malavika-biju/portfolio'
  }
];

const GithubSection = () => {
  return (
    <section id="github" className="section-container">
      <div className="section-header">
        <span className="section-label">Open Source</span>
        <h2 className="section-title">GitHub</h2>
      </div>
      
      <div className={styles.githubContainer}>
        {/* Profile Card */}
        <motion.div 
          className={styles.profileCard}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className={styles.profileHeader}>
            <div className={styles.avatar}>
              <img src="/assets/profile.png" alt="Malavika Biju" />
            </div>
            <div className={styles.profileInfo}>
              <h3 className={styles.profileName}>Malavika Biju</h3>
              <a href="https://github.com/malavika-biju" target="_blank" rel="noopener noreferrer" className={styles.profileHandle}>
                @malavika-biju
              </a>
            </div>
            <a href="https://github.com/malavika-biju" target="_blank" rel="noopener noreferrer" className={styles.followBtn}>
              <Github size={16} />
              View Profile
            </a>
          </div>
        </motion.div>

        {/* Repositories */}
        <div className={styles.repoGrid}>
          {curatedRepos.map((repo, index) => (
            <motion.div 
              key={index}
              className={styles.repoCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.repoHeader}>
                <a href={repo.url} target="_blank" rel="noopener noreferrer" className={styles.repoName}>
                  <Github size={18} />
                  {repo.name}
                </a>
                <a href={repo.url} target="_blank" rel="noopener noreferrer" className={styles.externalIcon}>
                  <ExternalLink size={16} />
                </a>
              </div>
              <p className={styles.repoDesc}>{repo.description}</p>
              <div className={styles.repoStats}>
                <div className={styles.statItem}>
                  <span className={styles.langColor} style={{ backgroundColor: repo.languageColor }}></span>
                  {repo.language}
                </div>
                <div className={styles.statItem}>
                  <Star size={14} />
                  {repo.stars}
                </div>
                <div className={styles.statItem}>
                  <GitBranch size={14} />
                  {repo.forks}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GithubSection;
