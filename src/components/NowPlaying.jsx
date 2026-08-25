const NowPlaying = () => {
  const mockData = {
    location: "ROUTE 1",
    badges: 0,
    party: [
      { slot: 1, name: "CHARMANDER", level: 5, hp: 20, maxHp: 20 },
      { slot: 2, name: null },
      { slot: 3, name: null },
      { slot: 4, name: null },
      { slot: 5, name: null },
      { slot: 6, name: null },
    ],
    lastMove: "TACKLE",
    log: [
      "Wild PIDGEY appeared.",
      "CHARMANDER used SCRATCH.",
      "Hit. Critical.",
      "Wild PIDGEY fainted.",
    ]
  }

  return (
    <div className="relative">
      <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-cathode">
        Now Playing
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Status */}
        <div className="space-y-6">
          {/* Location */}
          <div className="bg-gb-green/30 border-2 border-grass/50 p-6 rounded-lg">
            <div className="font-mono text-xs text-grass/70 mb-2">LOCATION</div>
            <div className="font-display text-3xl font-bold text-white">{mockData.location}</div>
            <div className="font-mono text-sm text-cathode mt-2">BADGES {mockData.badges}/8</div>
          </div>

          {/* Party */}
          <div className="bg-gb-green/30 border-2 border-grass/50 p-6 rounded-lg">
            <div className="font-mono text-xs text-grass/70 mb-4">PARTY</div>
            <div className="grid grid-cols-2 gap-3">
              {mockData.party.map((pokemon) => (
                <div 
                  key={pokemon.slot}
                  className={`relative p-3 rounded ${
                    pokemon.name 
                      ? 'bg-gb-dark/50 border border-grass/30' 
                      : 'bg-gb-dark/20 border border-grass/10'
                  }`}
                >
                  {pokemon.name ? (
                    <>
                      <div className="font-mono text-xs text-cathode font-bold">
                        {pokemon.name}
                      </div>
                      <div className="font-mono text-[10px] text-grass/70 mt-1">
                        Lv.{pokemon.level}
                      </div>
                      <div className="mt-2 bg-gb-dark/50 rounded-full h-1 overflow-hidden">
                        <div 
                          className="h-full bg-grass"
                          style={{ width: `${(pokemon.hp / pokemon.maxHp) * 100}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <div className="font-mono text-xs text-grass/30 text-center py-3">
                      —
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Log */}
        <div className="bg-gb-green/30 border-2 border-grass/50 p-6 rounded-lg">
          <div className="font-mono text-xs text-grass/70 mb-4">TRAINER LOG</div>
          <div className="space-y-2">
            {mockData.log.map((line, i) => (
              <div 
                key={i}
                className="font-mono text-sm text-white/90 leading-relaxed"
                style={{ 
                  animation: `fadeIn 0.3s ease-in ${i * 0.1}s backwards` 
                }}
              >
                <span className="text-cathode mr-2">▸</span>
                {line}
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-4 border-t border-grass/20">
            <div className="font-mono text-xs text-grass/70 mb-2">LAST INPUT</div>
            <div className="inline-block px-3 py-1 bg-brick/30 border border-brick/50 rounded font-mono text-sm text-cathode">
              A
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(-8px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  )
}

export default NowPlaying
