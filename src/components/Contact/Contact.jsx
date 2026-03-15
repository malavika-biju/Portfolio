import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    formData.append("access_key", "a7ea445e-e4d6-4533-ba37-018665342d71");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        e.target.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-container">
      <h2 className="section-title">Get In Touch</h2>

      <div className={styles.contactContainer}>
        <motion.div
          className={styles.contactInfo}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <h3>Let's Connect</h3>
          <p className={styles.contactDesc}>
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <Mail size={20} />
              </div>
              <a href="mailto:malavikabiju006@gmail.com">malavikabiju006@gmail.com</a>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <MapPin size={20} />
              </div>
              <span>Kerala, India</span>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <Linkedin size={20} />
              </div>
              <a href="https://www.linkedin.com/in/malavika-biju-485a97287/" target="_blank" rel="noopener noreferrer">linkedin.com/in/malavika-biju-485a97287</a>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <Github size={20} />
              </div>
              <a href="https://github.com/malavika-biju" target="_blank" rel="noopener noreferrer">github.com/malavika-biju</a>
            </div>
          </div>
        </motion.div>

        <motion.form 
          className={styles.contactForm}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
        >
          <div className={styles.formGroup}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Your Name" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Your Email" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
          </div>
          
          <button 
            type="submit" 
            className={styles.submitBtn} 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'} 
            {!isSubmitting && <Send size={18} />}
          </button>

          {submitStatus === 'success' && (
            <motion.div 
              className={styles.successMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CheckCircle size={18} /> Message sent successfully!
            </motion.div>
          )}

          {submitStatus === 'error' && (
            <motion.div 
              className={styles.errorMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AlertCircle size={18} /> Something went wrong. Please try again.
            </motion.div>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
