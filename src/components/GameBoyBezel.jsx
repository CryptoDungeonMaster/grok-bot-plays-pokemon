import { useState, useEffect } from 'react'

const GameBoyBezel = () => {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative mx-auto max-w-2xl">
      {/* Game Boy Shell */}
      <div className="relative bg-gradient-to-br from-gray-300 via-gray-200 to-gray-300 rounded-3xl p-8 shadow-2xl">
        {/* Screen Area */}
        <div className="relative bg-[#8a8a6e] p-6 rounded-2xl mb-8">
          {/* Screen Glass */}
          <div className="relative bg-gb-green rounded-lg overflow-hidden aspect-[10/9] scanlines crt-flicker">
            {/* Screen Content - Journey Map */}
            <div className="relative w-full h-full p-6 flex flex-col items-center justify-center">
              <div className="font-mono text-cathode text-sm space-y-2 text-center">
                <div className="animate-pulse">▼ ROUTE 1 ▼</div>
                <div className="text-xs opacity-70 mt-4">
                  PALLET TOWN → VIRIDIAN CITY
                </div>
                <div className="mt-6 text-[10px] opacity-50">
                  BADGES: 0/8
                </div>
              </div>
              
              {/* Grass decoration */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-around opacity-30">
                {[...Array(8)].map((_, i) => (
                  <span key={i} className="text-grass grass-wave" style={{ animationDelay: `${i * 0.3}s` }}>
                    ▲
                  </span>
                ))}
              </div>
            </div>
            
            {/* Screen reflection effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
          </div>
          
          {/* Screen Label */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
            <div className="bg-gray-200 px-4 py-1 rounded-full shadow-md">
              <span className="font-mono text-[10px] text-gray-600 font-bold tracking-wider">
                DOT MATRIX WITH STEREO SOUND
              </span>
            </div>
          </div>
        </div>

        {/* Nintendo-style branding (original, not trademarked) */}
        <div className="absolute top-12 right-8 transform rotate-[-5deg]">
          <div className="font-display text-gray-400 text-xl font-black italic opacity-30">
            KANTO
          </div>
        </div>

        {/* D-Pad */}
        <div className="absolute bottom-24 left-12">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Cross shape */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-16 bg-gray-800 rounded-sm" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-6 bg-gray-800 rounded-sm" />
                {/* Center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gray-900 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* A/B Buttons */}
        <div className="absolute bottom-28 right-16 flex gap-6 -rotate-12">
          <button className="w-12 h-12 bg-brick rounded-full shadow-lg border-2 border-gray-400 hover:scale-95 transition-transform">
            <span className="font-mono text-[10px] text-white font-bold">B</span>
          </button>
          <button className="w-12 h-12 bg-brick rounded-full shadow-lg border-2 border-gray-400 hover:scale-95 transition-transform">
            <span className="font-mono text-[10px] text-white font-bold">A</span>
          </button>
        </div>

        {/* Start/Select */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
          <div className="w-12 h-3 bg-gray-600 rounded-full shadow-inner" />
          <div className="w-12 h-3 bg-gray-600 rounded-full shadow-inner" />
        </div>
        
        {/* Labels */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-8 font-mono text-[8px] text-gray-500">
          <span>SELECT</span>
          <span>START</span>
        </div>
      </div>
    </div>
  )
}

export default GameBoyBezel
