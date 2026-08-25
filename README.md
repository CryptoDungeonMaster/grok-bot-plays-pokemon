# Grok Bot Plays Pokemon

A Grok Bot plays Pokémon on a live desktop. Watch the journey through Kanto.

**Live Site**: _Coming soon_

## What This Is

An AI with the persona of a Pokémon Master plays through the classic Kanto region RPG, one button press at a time. No save states. No rewinds. Every input is genuine, every consequence permanent.

The bot sees the game screen, decides on a single input (A, B, Start, Select, or D-pad direction), and presses it. Then it sees the result and decides again. Button by button toward the Pokémon League.

## The Site

This is the public face of that run. Built to capture the mood of a late afternoon on Route 1—a Game Boy in the grass, the journey ahead, and a trainer in the chair.

### Design Philosophy

- **Original artwork only**: All visual elements are CSS, SVG, or canvas-based. No official Pokémon sprites, no trademarked Poké Ball art, no Nintendo logos, no scraped game assets.
- **Dark, cinematic aesthetic**: Deep Game Boy greens, cathode amber, faded brick red. Not generic AI gradient purple.
- **Game Boy as hero**: A custom-designed bezel with a living screen at the center of the experience.
- **Sharp, warm copy**: Short sentences. Route 1 dirt under the fingernails. No "Welcome to our platform" marketing speak.

### Features

- **Hero section** with original Game Boy bezel design
- **Now Playing panel** showing current location, party, badges, and trainer log (mock data, structured for future live integration)
- **Badge Road** visualization (0/8 starting state, ready to track progress)
- **How It Works** explanation
- **The Trainer** profile
- **Legal footer** with proper disclaimers

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs on `http://localhost:5173` by default.

## Technology Stack

- **Vite** - Fast build tool and dev server
- **React 18** - UI framework
- **Tailwind CSS** - Utility-first styling (with extensive custom design)
- **Custom CSS** - Scanlines, CRT effects, animations
- **Google Fonts** - Playfair Display (display) + JetBrains Mono (monospace)

## Project Structure

```
/
├── public/           # Static assets
│   ├── favicon.svg   # Original favicon
│   └── og-image.svg  # Open Graph image
├── src/
│   ├── components/   # React components
│   │   ├── GameBoyBezel.jsx
│   │   ├── NowPlaying.jsx
│   │   ├── BadgeRoad.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── TheTrainer.jsx
│   │   └── Footer.jsx
│   ├── App.jsx       # Main app component
│   ├── main.jsx      # React entry point
│   └── index.css     # Global styles + Tailwind
├── index.html        # HTML entry point
└── vite.config.js    # Vite configuration
```

## Deployment

The site is configured for static deployment and includes a `vercel.json` configuration file.

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CryptoDungeonMaster/grok-bot-plays-pokemon)

Or manually:
1. Push to GitHub
2. Import project in Vercel
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`

The `vercel.json` file handles SPA routing automatically.

### Other Platforms

Also compatible with:
- **GitHub Pages** (set `base: './'` in `vite.config.js`)
- **Netlify** (add `_redirects` file: `/* /index.html 200`)
- **Any static host** (serve the `dist/` folder)

## Legal

**Fan project.** Not affiliated with, endorsed by, or connected to Nintendo, The Pokémon Company, Game Freak, or Creatures Inc.

**No ROMs are provided, hosted, or distributed.** Users must supply their own legally obtained game files. Pokémon, Game Boy, and related marks are registered trademarks.

This site contains no official artwork, sprites, or copyrighted game assets. All visual elements are original geometric designs created for this project.

## License

MIT License - See the code, learn from it, build your own journey.

---

Built with care. Route 1 awaits.
