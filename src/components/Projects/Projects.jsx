import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';

const projects = [
  {
    title: 'Eterna Cards',
    subtitle: 'Wedding Card Booking System',
    description: 'A full-stack application designed to streamline the wedding card booking process. Features comprehensive authentication, role-based access control, and a dedicated admin dashboard for managing bookings efficiently.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    githubRoute: 'https://github.com/malavika-biju/eterna-cards'
  },
  {
    title: 'Catalyst',
    subtitle: 'College Placement Management System',
    description: 'A dedicated platform connecting students, companies, and college administration. This role-based management system streamlines the entire placement process, featuring application tracking, interview scheduling, and analytical reporting.',
    techStack: ['Django', 'Python', 'HTML', 'CSS', 'JavaScript'],
    githubRoute: 'https://github.com/malavika-biju/college-placement-system'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <h2 className="section-title">Featured Projects</h2>
      
      <div className={styles.projectsGrid}>
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
