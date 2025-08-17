import { useEffect, useState } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import TopBar from './components/TopBar'
import Hero from './components/Hero'
import Facts from './components/Facts'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ThreeBackground from './components/ThreeBackground'
import ParticlesBackground from './components/ParticlesBackground'
import ScrollProgress from './components/ScrollProgress'

// Import GSAP and AOS
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

function App() {
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    })

    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Apply dark mode to document
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <Router>
      <div className="App">
        {/* Background Effects */}
        <ThreeBackground />
        <ParticlesBackground />
        
        {/* Scroll Progress */}
        <ScrollProgress />
        
        {/* Main Content */}
        <TopBar />
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <Hero />
        <Facts />
        <About />
        <Services />
        <Projects />
        <Team />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </Router>
  )
}

export default App
