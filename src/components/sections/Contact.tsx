"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Download, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import styles from './Contact.module.css'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    console.log("Form submitted (Demo only)")
    alert("This is a demo form. No actual email is sent.")
  }

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <motion.h2 
          className={styles.contactTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Let's build something intelligent.
        </motion.h2>
        
        <motion.div 
          className={styles.contactSubtitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Get in touch for opportunities or collaborations.
        </motion.div>

        <div className={styles.grid}>
          <motion.div 
            className={styles.info}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}><Mail size={24} /></div>
              <div className={styles.infoContent}>
                <h4>Email</h4>
                <a href="mailto:arryankhan724@gmail.com">arryankhan724@gmail.com</a>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}><Phone size={24} /></div>
              <div className={styles.infoContent}>
                <h4>Phone</h4>
                <a href="tel:+923441981128">+92 344 1981128</a>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}><MapPin size={24} /></div>
              <div className={styles.infoContent}>
                <h4>Location</h4>
                <p>Islamabad, Pakistan</p>
              </div>
            </div>

            <div style={{ marginTop: '1rem' }}>
              <a href="/Arryan_Muhammad_CV.docx" download className="btn-primary" style={{ display: 'inline-flex', marginBottom: '2rem' }}>
                <Download size={18} className="mr-2" style={{ marginRight: '8px' }} /> Download CV
              </a>
              
              <div className={styles.socials}>
                <a href="https://github.com/Arryan-56" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="GitHub">
                  <FaGithub size={20} />
                </a>
                <a href="https://linkedin.com/in/arryan-muhammad" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="LinkedIn">
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.formWrapper}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className={styles.input} 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className={styles.input} 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea 
                  id="message" 
                  className={styles.textarea} 
                  required 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                <Send size={18} style={{ marginRight: '8px' }} /> Send Message
              </button>
              <span className={styles.formNotice}>
                * Note: This form is a UI demonstration and does not send actual emails. Please use the provided email address to contact directly.
              </span>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
