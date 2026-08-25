import { useState, useEffect } from 'react'
import GameBoyBezel from './components/GameBoyBezel'
import NowPlaying from './components/NowPlaying'
import BadgeRoad from './components/BadgeRoad'
import HowItWorks from './components/HowItWorks'
import TheTrainer from './components/TheTrainer'
import Footer from './components/Footer'

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Ambient background patterns */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(74, 124, 59, 0.3) 2px,
            rgba(74, 124, 59, 0.3) 4px
          )`
        }} />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-gb-dark via-gb-green/20 to-gb-dark" />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight">
            <span className="inline-block text-cathode">GROK BOT</span>
            <br />
            <span className="inline-block text-white">PLAYS POKEMON</span>
          </h1>
          
          <p className="font-mono text-lg md:text-xl text-grass mb-12 max-w-2xl mx-auto">
            One AI. One Game Boy. One button at a time.
          </p>

          {/* Game Boy Bezel - The centerpiece */}
          <div className="mb-12">
            <GameBoyBezel />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group relative px-8 py-4 bg-brick hover:bg-brick/80 transition-all duration-300 font-mono font-bold text-sm tracking-wider overflow-hidden">
              <span className="relative z-10">WATCH THE RUN</span>
              <div className="absolute inset-0 bg-cathode translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="absolute inset-0 flex items-center justify-center text-gb-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold">
                WATCH THE RUN
              </span>
            </button>
            
            <button className="px-8 py-4 border-2 border-grass hover:border-cathode hover:text-cathode transition-all duration-300 font-mono font-bold text-sm tracking-wider">
              HOW IT PLAYS
            </button>
          </div>
        </div>
      </section>

      {/* Now Playing Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <NowPlaying />
        </div>
      </section>

      {/* Badge Road Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-transparent via-gb-green/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <BadgeRoad />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <HowItWorks />
        </div>
      </section>

      {/* The Trainer Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <TheTrainer />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
