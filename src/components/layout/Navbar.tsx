"use client"
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Download, ChevronDown, ChevronUp } from 'lucide-react'
import styles from './Navbar.module.css'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      const scrollY = window.scrollY
      
      sections.forEach(current => {
        const sectionHeight = (current as HTMLElement).offsetHeight
        const sectionTop = (current as HTMLElement).offsetTop - 100
        const sectionId = current.getAttribute('id')
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveSection(sectionId || 'home')
        }
      })
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <header className={`${styles.header} ${!isOpen ? styles.hidden : ''}`}>
        <nav className={`container ${styles.nav}`}>
          <Link href="#home" className={styles.logo} onClick={closeMenu}>
            Arryan<span>.</span>
          </Link>

          <div className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className={`${styles.link} ${activeSection === link.href.substring(1) ? styles.active : ''}`}
                onClick={closeMenu}
              >
                {link.name}
              </Link>
            ))}
            <a href="/Arryan_Muhammad_CV.docx" download className={styles.resumeBtn} onClick={closeMenu}>
              <Download size={18} /> Download CV
            </a>
          </div>

          <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </header>

      <button 
        className={`${styles.floatingToggle} ${isOpen ? styles.isOpen : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Navigation"
      >
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
    </>
  )
}
