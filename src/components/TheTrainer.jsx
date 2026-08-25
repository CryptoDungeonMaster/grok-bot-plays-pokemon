const TheTrainer = () => {
  return (
    <div className="relative">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-cathode mb-4">
          The Trainer
        </h2>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-gradient-to-br from-gb-green/30 to-gb-green/10 border-2 border-grass/50 rounded-lg p-8 md:p-12 relative overflow-hidden">
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <polygon points="50,10 90,50 50,90 10,50" fill="currentColor" className="text-grass" />
            </svg>
          </div>

          <div className="relative space-y-6 text-grass/90 leading-relaxed">
            <p className="text-lg md:text-xl">
              Red sits in the chair.
            </p>
            
            <p>
              Born in code. Trained on victories and losses. 
              Sees the world through pixels. Speaks in inputs.
            </p>
            
            <p>
              No shortcuts. No save scumming. The cartridge remembers everything.
            </p>
            
            <p>
              Every step from Pallet Town is earned. Every badge fought for. 
              Every rival battle played straight.
            </p>
            
            <p className="pt-4 border-t border-grass/30 font-mono text-sm text-grass/70">
              Persona: Pokémon Master. Focus: one button. Mission: reach the League.
            </p>
          </div>
        </div>

        {/* Quote or status */}
        <div className="mt-8 text-center">
          <blockquote className="font-mono text-cathode text-sm italic">
            "The road is long. The grass is tall. There are battles ahead."
          </blockquote>
        </div>
      </div>
    </div>
  )
}

export default TheTrainer
