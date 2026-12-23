# MOONFRAME

A premium cinematic release-page platform for an AI film and music studio. Built with React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Homepage** — Cinematic hero, featured release, release showcase grid, studio intro, footer
- **Music Release Page** (`/music`) — Cover hero, artist info, YouTube embed, about, tracklist, credits, streaming links, social links
- **Film Release Page** (`/film`) — Poster hero, film info, trailer embed, synopsis, director's note, cast/crew, runtime/genre, viewing links
- **Releases Catalog** (`/releases`) — Grid of all music and film releases
- **About Page** (`/about`) — Studio philosophy, disciplines, team, contact
- **Custom Cursor** — Desktop-only cursor with follower, respects reduced motion
- **Page Transitions** — Framer Motion AnimatePresence transitions between routes
- **SEO & Accessibility** — Meta tags, Open Graph, JSON-LD structured data, ARIA attributes

## Tech Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 4 (custom design system)
- Framer Motion 11 (animations, page transitions, scroll-triggered)
- React Router 7
- Lucide React (icons)
- Google Fonts (Cormorant Garamond, DM Sans)

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the dev server at `http://localhost:5173`

### Build

```bash
npm run build
```

Type-checks with TypeScript then builds for production to `dist/`

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

Runs `tsc --noEmit` for type checking

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── MediaPlayer.tsx
│   ├── SectionHeading.tsx
│   ├── AboutRelease.tsx
│   ├── Credits.tsx
│   ├── StreamingLinks.tsx
│   ├── SocialLinks.tsx
│   ├── Footer.tsx
│   ├── CustomCursor.tsx
│   └── index.ts
├── pages/                # Page components
│   ├── Home.tsx
│   ├── MusicRelease.tsx
│   ├── FilmRelease.tsx
│   ├── Releases.tsx
│   ├── About.tsx
│   └── NotFound.tsx
├── hooks/                # Custom React hooks
│   └── useScrollProgress.ts
├── data/                 # Release data
│   ├── musicRelease.ts
│   └── filmRelease.ts
├── types/                # TypeScript types
│   └── release.ts
├── utils/                # Utility functions
│   └── media.ts
├── App.tsx               # App router with transitions
├── main.tsx              # Entry point
└── index.css             # Global styles + Tailwind
```

## Custom Design System

### Colors (CSS Variables)

```css
--color-background: #080808
--color-background-secondary: #121212
--color-text: #F5F2EC
--color-text-secondary: #999999
--color-accent: #C5BBAA
--color-border: rgba(255, 255, 255, 0.12)
```

### Typography

- **Display/Serif**: Cormorant Garamond (300–700, italic)
- **UI/Sans**: DM Sans (400–700, italic)

### Tailwind Classes

- `.font-serif` — Cormorant Garamond
- `.font-sans` — DM Sans
- `.text-moonframe-text` — Primary text
- `.text-moonframe-text-secondary` — Muted text
- `.text-moonframe-accent` — Accent gold
- `.bg-moonframe-background` — Near-black background
- `.bg-moonframe-background-secondary` — Elevated surface
- `.border-moonframe-border` — Subtle border

## Demo Releases

### Music: "Beyond the Silence"
- Artist: L. Argent
- 8-track album with full credits
- Streaming: Spotify, Apple Music, Bandcamp, SoundCloud

### Film: "The Last Light"
- Director: L. Argent
- 18min Drama/Mystery
- Full cast & crew credits
- Viewing: Vimeo, MUBI, Festival circuit

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy

### Netlify

1. Connect repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Static Hosting

The `dist/` folder contains a complete static build. Serve with any static host (GitHub Pages, Cloudflare Pages, etc.).

## Accessibility

- Semantic HTML5
- ARIA labels and roles
- Focus-visible outlines
- Reduced motion support (`prefers-reduced-motion`)
- Sufficient color contrast
- Keyboard navigable

## License

MIT