// Centralized image configuration for MOONFRAME
// All images are served from public/images/ or external URLs

export const IMAGES = {
  hero: {
    // Main homepage hero background
    homepage: '/images/hero/homepage.webp',
    // Cinematic intro background
    intro: '/images/hero/intro.webp',
    // Fallback cinematic landscapes
    landscape1: '/images/hero/landscape-1.webp',
    landscape2: '/images/hero/landscape-2.webp',
  },
  music: {
    // Beyond the Silence
    btsCover: '/images/music/beyond-the-silence-cover.webp',
    btsHero: '/images/music/beyond-the-silence-hero.webp',
    btsArtist: '/images/music/beyond-the-silence-artist.webp',
    // Generic music placeholder
    placeholder: '/images/music/placeholder.webp',
  },
  films: {
    // The Last Light
    tllPoster: '/images/films/the-last-light-poster.webp',
    tllHero: '/images/films/the-last-light-hero.webp',
    tllStill1: '/images/films/the-last-light-still-1.webp',
    tllStill2: '/images/films/the-last-light-still-2.webp',
    // Generic film placeholder
    placeholder: '/images/films/placeholder.webp',
  },
  studio: {
    // Studio/about section imagery
    studio1: '/images/studio/studio-1.webp',
    studio2: '/images/studio/studio-2.webp',
    studio3: '/images/studio/studio-3.webp',
    placeholder: '/images/studio/placeholder.webp',
  },
  gallery: {
    // Release gallery thumbnails
    btsThumb: '/images/gallery/beyond-the-silence-thumb.webp',
    tllThumb: '/images/gallery/the-last-light-thumb.webp',
    placeholder: '/images/gallery/placeholder.webp',
  },
} as const;

// Release image mappings - ties release IDs to image paths
export const RELEASE_IMAGES: Record<string, {
  cover: string;
  hero: string;
  artist?: string;
  stills?: string[];
  thumb: string;
}> = {
  'beyond-the-silence': {
    cover: IMAGES.music.btsCover,
    hero: IMAGES.music.btsHero,
    artist: IMAGES.music.btsArtist,
    thumb: IMAGES.gallery.btsThumb,
  },
  'the-last-light': {
    cover: IMAGES.films.tllPoster,
    hero: IMAGES.films.tllHero,
    stills: [IMAGES.films.tllStill1, IMAGES.films.tllStill2],
    thumb: IMAGES.gallery.tllThumb,
  },
};

// Get release images by release ID
export function getReleaseImages(id: string) {
  return RELEASE_IMAGES[id] || {
    cover: IMAGES.music.placeholder,
    hero: IMAGES.films.placeholder,
    thumb: IMAGES.gallery.placeholder,
  };
}

// External fallback URLs (used when local images are not available)
export const FALLBACK_URLS = {
  hero: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80',
  musicCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161f1527?w=1200&q=80',
  musicHero: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1920&q=80',
  filmPoster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
  filmHero: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80',
  studio: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80',
} as const;
