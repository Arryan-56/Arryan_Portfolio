"use client"
import { motion } from 'framer-motion'
import { Trophy, Award, Target, Users, BookOpen, Star } from 'lucide-react'
import styles from './Achievements.module.css'

const achievements = [
  {
    title: "AI Club Member",
    subtitle: "Bahria University",
    icon: <Users size={20} />
  },
  {
    title: "AUREC 2026 Robotics Competition",
    subtitle: "Registered Participant",
    icon: <Target size={20} />
  },
  {
    title: "Research Project Leader",
    subtitle: "AI Chatbot psychological impact study",
    icon: <BookOpen size={20} />
  },
  {
    title: "2nd Position",
    subtitle: "Afaq Encyclopedia Competition",
    icon: <Trophy size={20} />
  },
  {
    title: "94% Matric",
    subtitle: "Science",
    icon: <Star size={20} />
  },
  {
    title: "85%+ Intermediate",
    subtitle: "ICS",
    icon: <Award size={20} />
  }
]

export default function Achievements() {
  return (
    <section className={`section ${styles.achievements}`}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Achievements & Activities
        </motion.h2>

        <div className={styles.grid}>
          {achievements.map((item, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>
                {item.icon}
              </div>
              <div className={styles.content}>
                <div className={styles.title}>{item.title}</div>
                <div className={styles.subtitle}>{item.subtitle}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
