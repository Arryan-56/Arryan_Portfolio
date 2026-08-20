"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X, Clapperboard, CloudDrizzle, Languages, Gamepad2, Rocket, FileText, Bell, Database, GraduationCap } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { 
  MovieIcon, WeatherIcon, TextConverterIcon, Connect4Icon, 
  SpaceShooterIcon, ChatbotIcon, PortalIcon, InventoryIcon, CoalIcon 
} from './ProjectIcons'
import styles from './Projects.module.css'

type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  features?: string[];
  technologies: string[];
  filters: string[];
  github?: string;
  role?: string;
  icon?: React.ReactNode;
  image?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Movie Recommendation System",
    category: "AI / ML | APIs",
    description: "An API-based movie recommendation system that recommends movies based on matching criteria such as IMDb rating, genre, and release year.",
    features: [
      "API integration",
      "Movie recommendation logic",
      "IMDb rating matching",
      "Genre filtering",
      "Release-year filtering",
      "Data-driven recommendation engine"
    ],
    technologies: ["Python", "REST APIs", "Data Processing"],
    filters: ["All", "AI / ML", "APIs", "Python", "Data"],
    icon: <MovieIcon />,
    github: "https://github.com/Arryan-56/Find-Your-Movie"
  },
  {
    id: 2,
    title: "Weather Tracker",
    category: "Web Development | APIs",
    description: "An API-powered weather tracker that provides the current temperature, a 5-day forecast, and weather information for any searched city.",
    features: [
      "Current temperature display",
      "5-day forecast",
      "Search any city functionality",
      "Weather API integration",
      "Forecast visualization"
    ],
    technologies: ["JavaScript", "HTML/CSS", "Weather API"],
    filters: ["All", "Web Development", "APIs"],
    icon: <WeatherIcon />,
    github: "https://github.com/Arryan-56/Weather-Tracker"
  },
  {
    id: 3,
    title: "Multilingual Text Converter",
    category: "AI / ML",
    description: "A multilingual speech and video text-processing application that converts voice into text and can extract/transcribe text from videos provided through a link.",
    features: [
      "Voice-to-text conversion",
      "Multiple language support",
      "Video text extraction/transcription",
      "Video-link input"
    ],
    technologies: ["Python", "Speech Processing", "Video Processing"],
    filters: ["All", "AI / ML", "Python"],
    icon: <TextConverterIcon />,
    github: "https://github.com/Arryan-56/Vocal-Script"
  },
  {
    id: 4,
    title: "AI-Powered Connect-4 Game",
    category: "AI / ML",
    description: "Human-vs-AI Connect-4 game implementing the Minimax algorithm with Alpha-Beta Pruning and custom heuristic board evaluation.",
    features: [
      "Human vs AI gameplay",
      "Minimax algorithm implementation",
      "Alpha-Beta Pruning for optimization",
      "Custom heuristic board evaluation"
    ],
    technologies: ["Python", "Pygame", "Minimax", "Alpha-Beta Pruning"],
    filters: ["All", "AI / ML", "Python"],
    github: "https://github.com/Arryan-56/Connector4u",
    icon: <Connect4Icon />
  },
  {
    id: 5,
    title: "Space Shooter — AI Game Analysis",
    category: "Data | Python",
    description: "A 2D shooter with real-time CSV data collection, player behavioral analysis, and Matplotlib visualization.",
    features: [
      "2D shooter gameplay mechanics",
      "Real-time CSV data collection",
      "Player behavioral analysis",
      "Matplotlib data visualization"
    ],
    technologies: ["Python", "Pygame", "Pandas", "Matplotlib"],
    filters: ["All", "Python", "Data"],
    github: "https://github.com/Arryan-56/GameProject-Pygame",
    icon: <SpaceShooterIcon />
  },
  {
    id: 6,
    title: "AI Chatbot Safety Research",
    category: "Research / AI Ethics",
    role: "Project Leader",
    description: "Research project investigating the psychological and social impact of AI chatbots and producing a structured safety guide for Pakistani senior citizens.",
    features: [
      "Psychological impact analysis",
      "Social behavior investigation",
      "Structured safety guide creation",
      "Targeted research for senior citizens"
    ],
    technologies: ["Research", "Data Analysis", "Ethics"],
    filters: ["All", "AI / ML", "Other"],
    icon: <ChatbotIcon />,
    github: "https://github.com/Arryan-56/Chatbot-Safety-Research"
  },
  {
    id: 7,
    title: "BU Portal Notifier",
    category: "Web Development",
    description: "A real-time LMS notification Chrome extension for Bahria University students using background service workers, chrome.alarms, and Manifest V3.",
    features: [
      "Real-time LMS notifications",
      "Chrome extension architecture",
      "Background service workers",
      "Manifest V3 integration"
    ],
    technologies: ["JavaScript", "HTML", "CSS", "Chrome API"],
    filters: ["All", "Web Development", "APIs"],
    icon: <PortalIcon />,
    github: "https://github.com/Arryan-56/BU-Portal-Notifier"
  },
  {
    id: 8,
    title: "Marble Inventory System — DMS",
    category: "Data | Python",
    description: "A desktop inventory management system using advanced SQL queries including JOINs, GROUP BY, and subqueries, with Matplotlib analytics dashboards.",
    features: [
      "Desktop inventory management",
      "Advanced SQL query implementation",
      "Database schema design",
      "Matplotlib analytics dashboard"
    ],
    technologies: ["Python", "SQLite", "Matplotlib"],
    filters: ["All", "Python", "Data"],
    icon: <InventoryIcon />,
    github: "https://github.com/Arryan-56/Marble-Inventory-System"
  },
  {
    id: 9,
    title: "COAL — College Opportunities Platform",
    category: "Web Development",
    description: "A full-stack MERN platform for student scholarship and internship discovery featuring smart search, application tracking, and REST API integration.",
    features: [
      "Full-stack MERN architecture",
      "Smart scholarship search",
      "Internship application tracking",
      "REST API integration"
    ],
    technologies: ["React", "Node.js", "MongoDB", "Tailwind"],
    filters: ["All", "Web Development", "Data", "APIs"],
    icon: <CoalIcon />,
    github: "https://github.com/Arryan-56/COAL-Platform"
  }
]

const filterOptions = ["All", "AI / ML", "Python", "Web Development", "Data", "APIs", "Other"]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects = projects.filter(p => p.filters.includes(activeFilter))

  // Close modal on escape key
  if (typeof window !== 'undefined') {
    window.onkeydown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
  }

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '1.5rem' }}
        >
          Featured Work
        </motion.h2>

        <div className={styles.filters}>
          {filterOptions.map((filter) => (
            <button
              key={filter}
              className={`${styles.filterBtn} ${activeFilter === filter ? styles.active : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Standard Projects */}
        <div className={styles.grid}>
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={styles.card}
                onClick={() => setSelectedProject(project)}
              >
                <div className={styles.cardVisual}>
                  {project.image ? (
                    <img src={project.image} alt={project.title} className={styles.projectImage} />
                  ) : (
                    project.icon
                  )}
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardCategory}>{project.category}</div>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardDesc}>{project.description}</p>
                  
                  <div className={styles.techList}>
                    {project.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className={styles.techBadge}>{tech}</span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className={styles.techBadge}>+{project.technologies.length - 3} more</span>
                    )}
                  </div>
                  
                  <div className={styles.cardFooter}>
                    <span className={styles.viewDetails}>
                      Details <ArrowRight size={16} className={styles.viewIcon} />
                    </span>
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={styles.githubLink}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaGithub size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              className={styles.modalOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                className={styles.modalContent}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button className={styles.closeBtn} onClick={() => setSelectedProject(null)}>
                  <X size={24} />
                </button>
                
                <div className={styles.modalHeader}>
                  <div className={styles.cardCategory}>{selectedProject.category}</div>
                  <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                  {selectedProject.role && (
                    <div style={{ marginBottom: '1rem', fontWeight: 500, color: 'var(--amber-600)' }}>
                      Role: {selectedProject.role}
                    </div>
                  )}
                  <div className={styles.techList} style={{ marginBottom: 0 }}>
                    {selectedProject.technologies.map(tech => (
                      <span key={tech} className={styles.techBadge}>{tech}</span>
                    ))}
                  </div>
                </div>
                
                <div className={styles.modalBody}>
                  <p style={{ fontSize: '1.1rem', color: 'var(--slate-700)', lineHeight: 1.8 }}>
                    {selectedProject.description}
                  </p>
                  
                  {selectedProject.features && (
                    <div className={styles.modalFeatures}>
                      <h4>Key Features</h4>
                      <ul className={styles.featureList}>
                        {selectedProject.features.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {selectedProject.github && (
                    <div style={{ marginTop: '3rem' }}>
                      <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        <FaGithub size={18} className="mr-2" style={{ marginRight: '8px' }} /> View Source Code
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
