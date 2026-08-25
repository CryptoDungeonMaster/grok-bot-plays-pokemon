const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Sees the screen",
      description: "Captures the game state. Reads HP bars, menus, maps. Computer vision on a live desktop.",
      icon: "▣"
    },
    {
      number: "02",
      title: "Picks one button",
      description: "A, B, Start, Select, or D-pad. One decision per frame. No save states. No rewinds.",
      icon: "▸"
    },
    {
      number: "03",
      title: "Presses it",
      description: "Sends the input to mGBA. The game responds. The loop continues. Button by button toward the League.",
      icon: "✓"
    }
  ]

  return (
    <div className="relative">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-cathode mb-4">
          How It Works
        </h2>
        <p className="font-mono text-grass text-sm max-w-2xl mx-auto">
          Three steps. One button at a time. No human intervention.
        </p>
      </div>

      <div className="space-y-8">
        {steps.map((step, index) => (
          <div 
            key={step.number}
            className="relative group"
          >
            <div className="flex gap-6 items-start">
              {/* Icon */}
              <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-grass/50 bg-gb-green/30 flex items-center justify-center group-hover:border-cathode/50 group-hover:bg-cathode/10 transition-all duration-300">
                <span className="text-2xl text-grass group-hover:text-cathode transition-colors">
                  {step.icon}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 pb-8 border-l-2 border-grass/20 pl-6 -ml-8 group-hover:border-grass/40 transition-colors">
                <div className="font-mono text-xs text-grass/50 mb-2">{step.number}</div>
                <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-cathode transition-colors">
                  {step.title}
                </h3>
                <p className="text-grass/80 leading-relaxed max-w-xl">
                  {step.description}
                </p>
              </div>
            </div>

            {/* Connector for next step */}
            {index < steps.length - 1 && (
              <div className="absolute left-8 bottom-0 w-0.5 h-8 bg-grass/20" />
            )}
          </div>
        ))}
      </div>

      {/* Technical note */}
      <div className="mt-12 bg-gb-green/20 border-l-4 border-grass/50 p-6 rounded-r-lg">
        <div className="flex gap-4">
          <div className="text-3xl opacity-30">⚡</div>
          <div>
            <p className="font-mono text-sm text-grass/90 leading-relaxed">
              Plays on a real desktop. mGBA emulator. ROM is user-supplied only. Never downloaded. 
              Every input is genuine. Every consequence permanent.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowItWorks
