"use client"
import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Database, LayoutTemplate } from 'lucide-react'
import styles from './Skills.module.css'

const skillCategories = [
  {
    title: "AI / MACHINE LEARNING",
    icon: <BrainCircuit size={24} />,
    skills: ["TensorFlow", "NumPy", "Pandas", "Matplotlib", "Minimax Algorithm", "Alpha-Beta Pruning", "Heuristic Evaluation"]
  },
  {
    title: "PROGRAMMING LANGUAGES",
    icon: <Code2 size={24} />,
    skills: ["Python", "C++", "SQL", "JavaScript", "Prolog", "HTML", "CSS"]
  },
  {
    title: "DATA & DATABASES",
    icon: <Database size={24} />,
    skills: ["Google Colab", "Jupyter Notebook", "CSV Processing", "SQLite", "MongoDB", "Data Visualization"]
  },
  {
    title: "WEB & DEVELOPMENT",
    icon: <LayoutTemplate size={24} />,
    skills: ["React", "Node.js", "Express.js", "REST APIs", "Chrome Extensions API", "Git", "GitHub", "VS Code"]
  }
]

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Skills & Expertise
        </motion.h2>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants} className={styles.category}>
              <div className={styles.categoryHeader}>
                <div className={styles.iconWrapper}>
                  {category.icon}
                </div>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
              </div>
              <div className={styles.skillList}>
                {category.skills.map((skill, sIndex) => (
                  <div key={sIndex} className={styles.skillItem}>
                    <span className={styles.skillIndicator}></span>
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
