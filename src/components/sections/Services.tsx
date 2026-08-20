"use client"
import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Globe, Sparkles, LineChart, Link, Search, Cog } from 'lucide-react'
import { FaChrome } from 'react-icons/fa'
import styles from './Services.module.css'

const services = [
  {
    title: "AI / MACHINE LEARNING DEVELOPMENT",
    icon: <BrainCircuit size={28} />,
    description: "Building intelligent predictive models and machine learning pipelines."
  },
  {
    title: "Python DEVELOPMENT",
    icon: <Code2 size={28} />,
    description: "Creating robust Python applications, scripts, and algorithms."
  },
  {
    title: "WEB DEVELOPMENT",
    icon: <Globe size={28} />,
    description: "Designing responsive, modern, and high-performance websites."
  },
  {
    title: "AI-POWERED APPLICATIONS",
    icon: <Sparkles size={28} />,
    description: "Integrating AI capabilities directly into functional web and desktop apps."
  },
  {
    title: "DATA ANALYSIS & VISUALIZATION",
    icon: <LineChart size={28} />,
    description: "Extracting insights from complex datasets and visualizing trends."
  },
  {
    title: "API INTEGRATION",
    icon: <Link size={28} />,
    description: "Connecting third-party services and building RESTful backend APIs."
  },
  {
    title: "SEO",
    icon: <Search size={28} />,
    description: "Optimizing web applications for search engine visibility and ranking."
  },
  {
    title: "CHROME EXTENSION DEVELOPMENT",
    icon: <FaChrome size={28} />,
    description: "Building custom browser extensions for automation and productivity."
  },
  {
    title: "AUTOMATION",
    icon: <Cog size={28} />,
    description: "Streamlining repetitive tasks and workflows through custom scripts."
  }
]

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
    <section id="services" className={`section ${styles.services}`}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Services
        </motion.h2>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants} className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
