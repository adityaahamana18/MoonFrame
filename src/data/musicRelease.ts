import type { MusicRelease } from '@/types/release';
import { FALLBACK_URLS } from '@/config/images';

export const musicRelease: MusicRelease = {
  id: 'beyond-the-silence',
  type: 'music',
  title: 'Beyond the Silence',
  subtitle: 'An original sound experience',
  description:
    'A cinematic musical journey through sound, emotion and memory. Composed as a meditation on the spaces between notes, where silence becomes its own instrument. Each track unfolds like a scene from an unwritten film, inviting the listener to project their own narrative onto the sonic landscape.',
  releaseDate: '2024-11-15',
  coverImage: FALLBACK_URLS.musicCover,
  heroImage: FALLBACK_URLS.musicHero,
  mediaUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  artist: 'MOONFRAME Collective',
  composer: 'A. Nocturne',
  producer: 'M. Aurelius',
  genre: 'Ambient / Cinematic',
  tracklist: [
    { number: 1, title: 'First Light', duration: '4:32' },
    { number: 2, title: 'Echoes in the Dark', duration: '5:18' },
    { number: 3, title: 'The Long Way Home', duration: '6:45' },
    { number: 4, title: 'Starlight Fragments', duration: '3:57' },
    { number: 5, title: 'Beyond the Silence', duration: '7:23' },
  ],
  credits: [
    { role: 'Composer', name: 'A. Nocturne' },
    { role: 'Producer', name: 'M. Aurelius' },
    { role: 'Mixing Engineer', name: 'S. Vesper' },
    { role: 'Mastering', name: 'L. Meridian' },
    { role: 'Cello', name: 'E. Corde' },
    { role: 'Piano', name: 'A. Nocturne' },
    { role: 'Synthesizer Programming', name: 'M. Aurelius' },
    { role: 'Art Direction', name: 'MOONFRAME Studio' },
    { role: 'Photography', name: 'J. Obscura' },
  ],
  streamingPlatforms: [
    { name: 'Spotify', url: 'https://open.spotify.com', icon: 'spotify' },
    { name: 'Apple Music', url: 'https://music.apple.com', icon: 'apple-music' },
    { name: 'Bandcamp', url: 'https://bandcamp.com', icon: 'bandcamp' },
    { name: 'SoundCloud', url: 'https://soundcloud.com', icon: 'soundcloud' },
  ],
  socialLinks: [
    { platform: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { platform: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
    { platform: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
  ],
};
