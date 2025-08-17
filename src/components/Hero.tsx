import { useEffect, useState } from 'react'
import { gsap } from 'gsap'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2426&q=80',
      subtitle: 'Innovative & Trusted IT Solutions Partner',
      title: 'SMART SOLUTIONS FOR MODERN BUSINESSES',
      description: 'Empowering businesses through cutting-edge software development, digital marketing, and technology-driven strategies. We build solutions tailored to help your business thrive in the digital age.',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2426&q=80',
      subtitle: 'Your Growth, Our Passion',
      title: 'PREMIUM DIGITAL SERVICES, DESIGNED FOR IMPACT',
      description: 'We specialize in delivering seamless digital solutions — from powerful software systems to strategic marketing campaigns — to help you achieve measurable results with confidence and ease.',
    }
  ]

  useEffect(() => {
    // Auto-slide carousel
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [slides.length])

  useEffect(() => {
    // Animate hero content
    const tl = gsap.timeline()
    
    tl.fromTo('.hero-subtitle',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1 }
    )
    .fromTo('.hero-title',
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('.hero-description',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('.hero-buttons',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.3'
    )
  }, [currentSlide])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h6 className="hero-subtitle text-blue-400 text-xl md:text-2xl font-semibold mb-4">
              {slides[currentSlide].subtitle}
            </h6>
            <h1 className="hero-title text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              {slides[currentSlide].title}
            </h1>
            <p className="hero-description text-white/90 text-lg md:text-xl mb-8 max-w-3xl leading-relaxed">
              {slides[currentSlide].description}
            </p>
            <div className="hero-buttons flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">
                <i className="fas fa-book-open mr-2"></i>
                Read More
              </button>
              <button className="btn-secondary bg-transparent border-white text-white hover:bg-white hover:text-dark">
                <i className="fas fa-phone mr-2"></i>
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-blue-500 w-8' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Carousel Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 z-20 group"
      >
        <i className="fas fa-chevron-left group-hover:scale-110 transition-transform"></i>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 z-20 group"
      >
        <i className="fas fa-chevron-right group-hover:scale-110 transition-transform"></i>
      </button>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 right-8 z-20">
        <div className="flex flex-col items-center text-white/70 animate-bounce">
          <span className="text-sm mb-2">Scroll Down</span>
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-purple-500/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-cyan-500/10 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
    </section>
  )
}

export default Hero
