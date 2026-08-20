"use client"
import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import styles from './Experience.module.css'

const experiences = [
  {
    id: 1,
    title: "Machine Learning Intern",
    company: "Flyrank — Internship",
    date: "Currently working / Present",
    description: "Currently working as a Machine Learning intern, focusing on AI model development, data processing, and intelligent systems."
  },
  {
    id: 2,
    title: "Web Developer Intern",
    company: "Flyrank — Internship",
    date: "Currently working / Present",
    description: "Contributing as a Web Developer intern, designing and building responsive web interfaces and integrating backend services."
  },
  {
    id: 3,
    title: "Freelance Web Developer & SEO",
    company: "Fiverr / Freelance",
    date: "2025 – Present",
    description: "Designed responsive portfolio and SEO websites for clients using HTML and CSS. Provided SEO optimization services to improve website visibility and search engine performance."
  }
]

export default function Experience() {
  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.h2>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id} 
              className={styles.item}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className={styles.marker}></div>
              <div className={styles.content}>
                <div className={styles.header}>
                  <div className={styles.titleGroup}>
                    <h3>{exp.title}</h3>
                    <div className={styles.company}>{exp.company}</div>
                  </div>
                  <div className={styles.date}>
                    <Calendar size={14} />
                    {exp.date}
                  </div>
                </div>
                <p className={styles.description}>
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
