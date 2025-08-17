import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const Facts = () => {
  const factsRef = useRef<HTMLDivElement>(null)

  const facts = [
    {
      number: 49,
      suffix: '+',
      description: 'Success in getting happy customers',
      icon: 'fas fa-smile',
      color: 'text-blue-500'
    },
    {
      number: 25,
      suffix: 'K+',
      description: 'Thousands of successful business',
      icon: 'fas fa-business-time',
      color: 'text-green-500'
    },
    {
      number: 75,
      suffix: '+',
      description: 'Total clients who love SoluServ',
      icon: 'fas fa-heart',
      color: 'text-red-500'
    },
    {
      number: 5,
      suffix: '★',
      description: 'Stars reviews given by satisfied clients',
      icon: 'fas fa-star',
      color: 'text-yellow-500'
    }
  ]

  useEffect(() => {
    if (!factsRef.current) return

    // Counter animation
    facts.forEach((fact, index) => {
      const counter = factsRef.current?.querySelector(`.counter-${index}`)
      if (!counter) return

      gsap.fromTo(counter,
        { textContent: 0 },
        {
          textContent: fact.number,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: factsRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          },
          onUpdate: function() {
            if (counter instanceof HTMLElement) {
              counter.textContent = Math.ceil(parseFloat(counter.textContent || '0')).toString()
            }
          }
        }
      )
    })

    // Card animations
    gsap.fromTo('.fact-card',
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: factsRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  }, [])

  return (
    <section 
      ref={factsRef}
      className="py-20 bg-gradient-to-r from-slate-800 via-blue-900 to-purple-900 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facts.map((fact, index) => (
            <div 
              key={index}
              className="fact-card text-center group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="card bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 group-hover:scale-105">
                <div className={`text-4xl mb-4 ${fact.color} group-hover:scale-110 transition-transform duration-300`}>
                  <i className={fact.icon}></i>
                </div>
                
                <div className="flex items-center justify-center mb-4">
                  <span className={`counter-${index} text-4xl lg:text-5xl font-bold text-white mr-2`}>
                    0
                  </span>
                  <span className="text-2xl lg:text-3xl font-bold text-blue-400">
                    {fact.suffix}
                  </span>
                </div>
                
                <p className="text-white/90 text-sm lg:text-base leading-relaxed">
                  {fact.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500/20 rounded-full animate-float"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 bg-purple-500/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-cyan-500/20 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
        </div>
      </div>
    </section>
  )
}

export default Facts
