"use client"
import { motion } from 'framer-motion'
import styles from './AboutCode.module.css'

export default function AboutCodeAnimation() {
  const codeLines = [
    { text: "#include <iostream>", color: "var(--amber-600)" },
    { text: "using namespace std;", color: "var(--amber-600)" },
    { text: "", color: "inherit" },
    { text: "int main() {", color: "var(--slate-700)" },
    { text: "    string name = \"Arryan Muhammad\";", color: "var(--amber-500)" },
    { text: "    cout << \"Hello, \" << name << \"!\\n\";", color: "var(--slate-600)" },
    { text: "    return 0;", color: "var(--amber-600)" },
    { text: "}", color: "var(--slate-700)" }
  ];

  return (
    <div className={styles.terminal}>
      <div className={styles.header}>
        <div className={styles.buttons}>
          <div className={styles.btn} style={{ backgroundColor: '#ff5f56' }}></div>
          <div className={styles.btn} style={{ backgroundColor: '#ffbd2e' }}></div>
          <div className={styles.btn} style={{ backgroundColor: '#27c93f' }}></div>
        </div>
        <div className={styles.title}>main.cpp</div>
      </div>
      <div className={styles.codeBody}>
        {codeLines.map((line, lineIndex) => (
          <div key={lineIndex} className={styles.line}>
            <span className={styles.lineNumber}>{lineIndex + 1}</span>
            <span className={styles.codeText} style={{ color: line.color }}>
              {line.text.split('').map((char, charIndex) => (
                <motion.span
                  key={charIndex}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (lineIndex * 0.15) + (charIndex * 0.01) }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </div>
        ))}
        <motion.div 
          className={styles.output}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 2.0, duration: 0.4 }}
        >
          <div className={styles.outputHeader}>Terminal Output:</div>
          <div className={styles.outputText}>&gt; Hello, Arryan Muhammad!</div>
        </motion.div>
      </div>
    </div>
  )
}
