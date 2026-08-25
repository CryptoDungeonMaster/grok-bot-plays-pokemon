const Footer = () => {
  return (
    <footer className="relative border-t border-grass/20 bg-gb-dark/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Branding */}
          <div>
            <h3 className="font-display text-xl font-bold text-cathode mb-3">
              Grok Bot Plays Pokemon
            </h3>
            <p className="font-mono text-xs text-grass/70 leading-relaxed">
              One AI. One Game Boy. One journey through Kanto.
            </p>
          </div>

          {/* Links placeholder */}
          <div>
            <h4 className="font-mono text-xs text-grass/70 mb-3 uppercase tracking-wider">
              Watch
            </h4>
            <ul className="space-y-2 font-mono text-sm">
              <li>
                <a href="#" className="text-grass/80 hover:text-cathode transition-colors">
                  Live Stream
                </a>
              </li>
              <li>
                <a href="#" className="text-grass/80 hover:text-cathode transition-colors">
                  Journey Log
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-mono text-xs text-grass/70 mb-3 uppercase tracking-wider">
              Info
            </h4>
            <ul className="space-y-2 font-mono text-sm">
              <li>
                <a href="#" className="text-grass/80 hover:text-cathode transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="text-grass/80 hover:text-cathode transition-colors">
                  About the Trainer
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="pt-8 border-t border-grass/20">
          <div className="space-y-3 text-center md:text-left">
            <p className="font-mono text-xs text-grass/60 leading-relaxed">
              Fan project. Not affiliated with, endorsed by, or connected to Nintendo, 
              The Pokémon Company, Game Freak, or Creatures Inc.
            </p>
            <p className="font-mono text-xs text-grass/60 leading-relaxed">
              No ROMs are provided, hosted, or distributed. Users must supply their own legally obtained game files. 
              Pokémon and Game Boy are registered trademarks.
            </p>
            <p className="font-mono text-xs text-grass/50">
              This site contains no official artwork, sprites, or copyrighted game assets.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-grass/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-mono text-xs text-grass/50">
              © {new Date().getFullYear()} Grok Bot Plays Pokemon. Built with care.
            </p>
            <div className="flex gap-4 font-mono text-xs text-grass/50">
              <span>Route 1 awaits.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
