"use client"
import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <div className={styles.name}>Arryan Muhammad</div>
        <div className={styles.title}>Aspiring AI/ML Engineer</div>
        
        <div className={styles.links}>
          <a href="https://github.com/Arryan-56" target="_blank" rel="noopener noreferrer" className={styles.link}>GitHub</a>
          <a href="https://linkedin.com/in/arryan-muhammad" target="_blank" rel="noopener noreferrer" className={styles.link}>LinkedIn</a>
          <a href="mailto:arryankhan724@gmail.com" className={styles.link}>Email</a>
        </div>
        
        <div className={styles.copyright}>
          &copy; {currentYear} Arryan Muhammad. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
