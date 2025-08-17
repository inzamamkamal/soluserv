import { useEffect } from 'react'

const ParticlesBackground = () => {
  useEffect(() => {
    // Simple CSS-based particles animation
    const createParticle = () => {
      const particle = document.createElement('div')
      particle.className = 'particle'
      particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: linear-gradient(45deg, #3b82f6, #8b5cf6);
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        opacity: 0.6;
        animation: float-particle 10s linear infinite;
      `
      
      particle.style.left = Math.random() * window.innerWidth + 'px'
      particle.style.top = window.innerHeight + 'px'
      particle.style.animationDelay = Math.random() * 5 + 's'
      
      document.body.appendChild(particle)
      
      setTimeout(() => {
        particle.remove()
      }, 10000)
    }

    // Add CSS animation
    if (!document.querySelector('#particle-styles')) {
      const style = document.createElement('style')
      style.id = 'particle-styles'
      style.textContent = `
        @keyframes float-particle {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
            opacity: 0;
          }
        }
      `
      document.head.appendChild(style)
    }

    const interval = setInterval(createParticle, 500)

    return () => {
      clearInterval(interval)
      document.querySelectorAll('.particle').forEach(p => p.remove())
    }
  }, [])

  return null
}

export default ParticlesBackground
