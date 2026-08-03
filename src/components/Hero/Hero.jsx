import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Download, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <div className={styles.textSide}>


            <motion.h1 className={styles.name} variants={itemVariants}>
              Malavika Biju
            </motion.h1>

            <motion.h2 className={styles.title} variants={itemVariants}>
              Full Stack Developer | Python • React • Django • SQL
            </motion.h2>

            <motion.div className={styles.techTags} variants={itemVariants}>
              {['Python', 'ASP.NET', 'SQL', 'JavaScript'].map((tech, i) => (
                <React.Fragment key={tech}>
                  <span className={styles.techTag}>{tech}</span>
                  {i < 3 && <span className={styles.techDivider}>•</span>}
                </React.Fragment>
              ))}
            </motion.div>

            <motion.p className={styles.description} variants={itemVariants}>
              BCA graduate passionate about building scalable web applications,
              ERP systems, and solving real-world business problems.
            </motion.p>

            <motion.div className={styles.buttonGroup} variants={itemVariants}>
              <a href="/resume.pdf" download className={styles.primaryBtn}>
                <Download size={18} />
                Download Resume
              </a>
              <a
                href="https://github.com/malavika-biju"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                <Github size={18} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/malavika-biju-485a97287/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a
                href="mailto:malavikabiju006@gmail.com"
                className={styles.secondaryBtn}
              >
                <Mail size={18} />
                Email Me
              </a>
            </motion.div>
          </div>

          {/* Right - Profile Photo */}
          <motion.div
            className={styles.photoSide}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className={styles.photoWrapper}>
              <div className={styles.photoGlow}></div>
              <div className={styles.photoRing}>
                <img
                  src="/assets/profile.png"
                  alt="Malavika Biju — Software Developer"
                  className={styles.profilePhoto}
                />
              </div>
              <div className={styles.floatingBadge}>
                <span className={styles.floatingIcon} style={{ display: 'flex' }}><Code2 size={18} /></span>
                <span>Software Developer</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <Link to="about" smooth={true} duration={500} offset={-80}>
          <div className={styles.scrollMouse}>
            <div className={styles.scrollDot}></div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
