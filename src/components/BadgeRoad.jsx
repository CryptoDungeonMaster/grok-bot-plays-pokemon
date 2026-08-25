const BadgeRoad = () => {
  const badges = [
    { name: "Boulder", city: "Pewter", earned: false },
    { name: "Cascade", city: "Cerulean", earned: false },
    { name: "Thunder", city: "Vermilion", earned: false },
    { name: "Rainbow", city: "Celadon", earned: false },
    { name: "Soul", city: "Fuchsia", earned: false },
    { name: "Marsh", city: "Saffron", earned: false },
    { name: "Volcano", city: "Cinnabar", earned: false },
    { name: "Earth", city: "Viridian", earned: false },
  ]

  return (
    <div className="relative">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-cathode mb-4">
          The Road
        </h2>
        <p className="font-mono text-grass text-sm">
          PALLET TOWN → INDIGO PLATEAU
        </p>
      </div>

      {/* Journey path */}
      <div className="relative max-w-5xl mx-auto">
        {/* Path line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-grass/30 -translate-y-1/2 hidden md:block" />
        
        {/* Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative">
          {badges.map((badge, index) => (
            <div 
              key={badge.name}
              className="relative flex flex-col items-center group"
            >
              {/* Badge container */}
              <div className={`
                relative w-20 h-20 rounded-full border-4 transition-all duration-500
                ${badge.earned 
                  ? 'border-cathode bg-cathode/20 badge-glow' 
                  : 'border-grass/40 bg-gb-dark/60 hover:border-grass/60'
                }
              `}>
                {/* Badge design - geometric pattern */}
                <div className="absolute inset-2 flex items-center justify-center">
                  {badge.earned ? (
                    <div className="text-cathode text-2xl">★</div>
                  ) : (
                    <div className="relative w-full h-full opacity-40">
                      <svg viewBox="0 0 40 40" className="w-full h-full">
                        <polygon 
                          points="20,5 30,15 30,25 20,35 10,25 10,15" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="1.5"
                          className="text-grass"
                        />
                        <circle 
                          cx="20" 
                          cy="20" 
                          r="6" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="1.5"
                          className="text-grass"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Number indicator */}
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gb-dark border-2 border-grass/50 flex items-center justify-center">
                  <span className="font-mono text-xs text-grass/70 font-bold">
                    {index + 1}
                  </span>
                </div>
              </div>

              {/* Badge info */}
              <div className="mt-4 text-center">
                <div className={`font-mono text-sm font-bold transition-colors ${
                  badge.earned ? 'text-cathode' : 'text-grass/60'
                }`}>
                  {badge.name}
                </div>
                <div className="font-mono text-xs text-grass/50 mt-1">
                  {badge.city}
                </div>
              </div>

              {/* Hover state */}
              {!badge.earned && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute w-24 h-24 rounded-full border border-grass/30 animate-ping" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Progress indicator */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-gb-green/30 border-2 border-grass/50 px-8 py-4 rounded-lg">
            <div className="font-mono text-xs text-grass/70 mb-2">JOURNEY PROGRESS</div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold text-white">0</span>
              <span className="font-mono text-xl text-grass/50">/</span>
              <span className="font-display text-2xl text-grass/70">8</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BadgeRoad
