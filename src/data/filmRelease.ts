import type { FilmRelease } from '@/types/release';
import { FALLBACK_URLS } from '@/config/images';

export const filmRelease: FilmRelease = {
  id: 'the-last-light',
  type: 'film',
  title: 'The Last Light',
  subtitle: 'Some stories never fade',
  description:
    'A cinematic short-film concept exploring memory, isolation and the passage of time. In a world where moments dissolve like breath on glass, one keeper tends to the final lighthouse — a beacon not for ships, but for memories themselves. As the light dims, the boundary between past and present dissolves, revealing that some stories are never truly lost, only waiting to be remembered.',
  releaseDate: '2024-10-22',
  coverImage: FALLBACK_URLS.filmPoster,
  heroImage: FALLBACK_URLS.filmHero,
  mediaUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  director: 'L. Argent',
  cast: [
    { role: 'The Keeper', actor: 'M. Thorne' },
    { role: 'The Visitor', actor: 'E. Vale' },
    { role: 'Voice of Memory', actor: 'C. Nocturne' },
  ],
  cinematographer: 'R. Lumière',
  editor: 'S. Montage',
  runtime: '18 min',
  genre: 'Drama / Sci-Fi',
  credits: [
    { role: 'Director', name: 'L. Argent' },
    { role: 'Writer', name: 'L. Argent' },
    { role: 'Cinematographer', name: 'R. Lumière' },
    { role: 'Editor', name: 'S. Montage' },
    { role: 'Original Score', name: 'A. Nocturne' },
    { role: 'Sound Design', name: 'M. Aurelius' },
    { role: 'Production Design', name: 'MOONFRAME Studio' },
    { role: 'Colorist', name: 'V. Prism' },
    { role: 'Executive Producer', name: 'MOONFRAME Collective' },
  ],
  streamingPlatforms: [
    { name: 'Vimeo On Demand', url: 'https://vimeo.com/ondemand', icon: 'vimeo' },
    { name: 'FilmShorts', url: 'https://filmshorts.com', icon: 'film' },
    { name: 'MUBI', url: 'https://mubi.com', icon: 'mubi' },
  ],
  socialLinks: [
    { platform: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { platform: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
    { platform: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
  ],
};
