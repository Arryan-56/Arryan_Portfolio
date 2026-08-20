"use client"
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Calendar, GraduationCap } from 'lucide-react'
import AboutCodeAnimation from './AboutCodeAnimation'
import styles from './About.module.css'

export default function About() {
  const courses = [
    "Machine Learning",
    "Artificial Intelligence",
    "Data Structures",
    "DBMS",
    "OOP",
    "Data Comm & Networking",
    "COAL"
  ]

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '1rem' }}
        >
          About Me
        </motion.h2>

        <div className={styles.grid}>
          <motion.div 
            className={styles.content}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
          >
            <motion.p className={styles.text} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
              I'm a <span className={styles.highlight}>BS in Artificial Intelligence</span> student at Bahria University building ML systems that solve real problems. Currently working on structured content clustering at FlyRank (30K+ pages, 32 clients) while completing my capstone in metric-based performance archetype detection.
            </motion.p>
            
            <motion.p className={styles.text} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
              I don't just study ML—<span className={styles.highlight}>I ship it</span>. Recent work includes a collaborative filtering recommender (0.88 RMSE, Streamlit deployed), full-stack opportunity discovery platform (Flask + React), and game AI with Minimax algorithms. I'm comfortable across the entire stack: training models with DuckDB pipelines, building REST APIs, deploying to production.
            </motion.p>

            <motion.p className={styles.text} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
              <span className={styles.highlight}>Currently:</span> FlyRank capstone—baseline scorers + performance clustering<br/>
              <span className={styles.highlight}>Tech:</span> Python · React · ML · DuckDB · Docker<br/>
              <span className={styles.highlight}>Focus:</span> End-to-end systems that combine sophisticated models with practical UX
            </motion.p>

            <div className={styles.education}>
              <h3 className={styles.degree}>BS Artificial Intelligence</h3>
              <div className={styles.university}>Bahria University, Islamabad</div>
              <div className={styles.eduDetails}>
                <span className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Calendar size={16} /> 2024–2028 (5th Semester)
                </span>
                <span className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <GraduationCap size={16} /> CGPA: 3.4/4.0
                </span>
              </div>

              <div className={styles.coursework}>
                <div className={styles.courseworkTitle}>Relevant Coursework</div>
                <div className={styles.tags}>
                  {courses.map(course => (
                    <span key={course} className={styles.tag}>{course}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.visual}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <AboutCodeAnimation />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
