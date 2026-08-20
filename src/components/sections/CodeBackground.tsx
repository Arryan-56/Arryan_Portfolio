"use client"
import { useEffect, useRef } from 'react'

export default function CodeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    resize()

    const handleScroll = () => {
      const scrollY = window.scrollY || 0;
      // Max out at 4px blur after scrolling 400px down
      const blurAmount = Math.min(4, Math.max(0, scrollY / 100));
      canvas.style.filter = `blur(${blurAmount}px)`;
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    const characters = 'const let var function => return () {} [] true false === import from export default async await yield class extends interface type'.split(' ')
    const fontSize = 14
    
    // Matrix column setup
    const columns = Math.max(1, Math.floor(canvas.width / (fontSize * 4)))
    const drops = Array(columns).fill(1)

    const colors = [
      'rgba(217, 119, 6, 0.4)',  // amber-600
      'rgba(15, 23, 42, 0.3)',   // slate-900
      'rgba(245, 158, 11, 0.4)', // amber-500
      'rgba(71, 85, 105, 0.3)',  // slate-600
    ]

    const draw = () => {
      // Light background fade effect to create trail
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)' 
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Dynamic color based on scroll depth
      const sectionHeight = window.innerHeight || 800;
      const scrollY = window.scrollY || 0;
      const sectionIndex = Math.floor(scrollY / (sectionHeight * 0.8));
      
      ctx.fillStyle = colors[sectionIndex % colors.length]
      ctx.font = `${fontSize}px "Space Grotesk", monospace`

      for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)]
        
        ctx.fillText(text, i * fontSize * 5, drops[i] * fontSize)

        // Reset drop randomly to create varied staggered effect
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
          drops[i] = 0
        }
        drops[i]++
      }
      
      // Control animation speed (slower than standard matrix for cleaner look)
      setTimeout(() => {
        animationFrameId = requestAnimationFrame(draw)
      }, 50)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 50,
        opacity: 0.7,
        pointerEvents: 'none',
        mixBlendMode: 'multiply'
      }}
    />
  )
}
