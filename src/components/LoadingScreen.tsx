import { useEffect } from 'react'
import { gsap } from 'gsap'

const LoadingScreen = () => {
  useEffect(() => {
    // GSAP loading animation
    const tl = gsap.timeline()
    
    tl.fromTo('.loading-spinner', 
      { rotation: 0 },
      { rotation: 360, duration: 1, ease: 'none', repeat: -1 }
    )
    
    tl.fromTo('.loading-text',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 }
    )
  }, [])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-slate-900 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="loading-spinner mb-8 mx-auto"></div>
        <div className="loading-text">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="gradient-text">SoluServ</span>
          </h2>
          <p className="text-gray-300 text-lg">Digital Solutions & Software Development</p>
          <div className="mt-4">
            <div className="w-48 h-1 bg-gray-700 rounded-full mx-auto overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-purple-500/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-cyan-500/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  )
}

export default LoadingScreen
