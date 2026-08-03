import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';

const featuredProject = {
  title: 'Catalyst',
  description: 'A dedicated platform connecting students, companies, and college administration. This role-based management system streamlines the entire placement process, featuring application tracking, interview scheduling, and analytical reporting.',
  techStack: ['Django', 'Python', 'SQLite', 'Chart.js'],
  githubRoute: 'https://github.com/malavika-biju/college-placement-system',
  liveRoute: '#',
  features: ['Role-based access', 'Application tracking', 'Analytical reporting'],
  image: 'placeholder-catalyst'
};

const otherProjects = [
  {
    title: 'Developer Portfolio',
    description: 'A modern, responsive personal portfolio built with React, Vite, and Framer Motion. Deployed on Netlify with CI/CD for continuous deployment.',
    techStack: ['React', 'Vite', 'Framer Motion', 'Netlify'],
    githubRoute: 'https://github.com/malavika-biju/Portfolio',
    liveRoute: '#',
    image: 'placeholder-portfolio'
  },
  {
    title: 'Eterna Cards',
    description: 'A full-stack application designed to streamline the wedding card booking process. Features comprehensive authentication, role-based access control, and a dedicated admin dashboard for managing bookings efficiently.',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
    githubRoute: 'https://github.com/malavika-biju/eterna-cards',
    image: 'placeholder-eterna'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <div className="section-header">
        <span className="section-label">Portfolio</span>
        <h2 className="section-title">Featured Project</h2>
      </div>
      
      <div className={styles.featuredContainer}>
        <ProjectCard project={featuredProject} isFeatured={true} />
      </div>

      <div className="section-header" style={{ marginTop: '80px', marginBottom: '40px' }}>
        <h2 className="section-title">Other Projects</h2>
      </div>

      <div className={styles.projectsGrid}>
        {otherProjects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
