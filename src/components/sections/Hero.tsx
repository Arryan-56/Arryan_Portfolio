"use client"
import { motion, Variants } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import Link from 'next/link'
import styles from './Hero.module.css'

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bgElements}>
        <motion.div 
          className={styles.circle1}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -20, 0] }}
          transition={{ 
            opacity: { duration: 1.5 },
            scale: { duration: 1.5 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
        />
        <motion.div 
          className={styles.circle2}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, 20, 0] }}
          transition={{ 
            opacity: { duration: 1.5, delay: 0.3 },
            scale: { duration: 1.5, delay: 0.3 },
            y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
          }}
        />
      </div>

      <div className="container">
        <motion.div 
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className={styles.badge}>
            🟢 Open to collaborations · Internship, contract, full-time
          </motion.div>
          
          <motion.h1 variants={itemVariants} className={styles.name}>
            Arryan Muhammad
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className={styles.title}>
            Aspiring AI/ML Engineer
          </motion.h2>
          
          <motion.div variants={itemVariants} className={styles.tagline}>
            "Talk is cheap. Show me the code."
          </motion.div>
          
          <motion.p variants={itemVariants} className={styles.intro}>
            Building ML systems and full-stack apps that matter. Currently: FlyRank capstone (metric-based content clustering).
          </motion.p>
          
          <motion.p variants={itemVariants} className={styles.techStack}>
            Tech: Python · React · ML · DuckDB · Docker
          </motion.p>
          
          <motion.div variants={itemVariants} className={styles.ctas}>
            <Link href="#projects" className="btn-primary">
              View Projects <ArrowRight size={18} className="ml-2" style={{ marginLeft: '8px' }} />
            </Link>
            <a href="/Arryan_Muhammad_CV.docx" download className="btn-secondary">
              <Download size={18} className="mr-2" style={{ marginRight: '8px' }} /> Download CV
            </a>
            <a href="https://github.com/Arryan-56" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="GitHub">
              <FaGithub size={22} />
            </a>
            <a href="https://www.linkedin.com/in/arryan-muhammad-6280213b6/" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="LinkedIn">
              <FaLinkedin size={22} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
