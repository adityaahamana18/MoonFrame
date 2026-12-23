export type ReleaseType = 'music' | 'film';

export interface BaseRelease {
  id: string;
  type: ReleaseType;
  title: string;
  subtitle: string;
  description: string;
  releaseDate: string;
  coverImage: string;
  heroImage: string;
  mediaUrl: string;
  credits: Credit[];
  streamingPlatforms: StreamingPlatform[];
  socialLinks: SocialLink[];
}

export interface MusicRelease extends BaseRelease {
  type: 'music';
  artist: string;
  composer?: string;
  producer?: string;
  tracklist?: Track[];
  genre?: string;
}

export interface FilmRelease extends BaseRelease {
  type: 'film';
  director: string;
  cast: CastMember[];
  cinematographer?: string;
  editor?: string;
  runtime: string;
  genre?: string;
}

export type Release = MusicRelease | FilmRelease;

export interface Credit {
  role: string;
  name: string;
}

export interface Track {
  number: number;
  title: string;
  duration: string;
}

export interface CastMember {
  role: string;
  actor: string;
}

export interface StreamingPlatform {
  name: string;
  url: string;
  icon: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
