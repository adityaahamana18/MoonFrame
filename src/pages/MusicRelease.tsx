import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { MediaPlayer } from '@/components/MediaPlayer';
import { AboutRelease } from '@/components/AboutRelease';
import { Credits } from '@/components/Credits';
import { StreamingLinks } from '@/components/StreamingLinks';
import { SocialLinks } from '@/components/SocialLinks';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { musicRelease } from '@/data/musicRelease';
import { useReducedMotion } from '@/hooks/useScrollProgress';

export function MusicRelease() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const release = musicRelease;

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-moonframe-background text-moonframe-text">
      <CustomCursor />
      <Navbar />

      <Hero
        title={release.title}
        subtitle={release.subtitle}
        description={release.description}
        ctaText="Listen Now"
        ctaHref="#player"
        backgroundImage={release.heroImage}
        className="pt-20"
      />

      <section id="info" className="py-20 md:py-32 px-6" aria-labelledby="release-info-heading">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
              className="flex-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="font-sans text-xs uppercase tracking-widest text-moonframe-accent">
                  Music Release
                </span>
                <span className="font-sans text-xs uppercase tracking-wider text-moonframe-text-secondary">
                  {new Date(release.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                {release.genre && (
                  <span className="px-3 py-1 bg-moonframe-background-secondary border border-moonframe-border text-moonframe-text-secondary font-sans text-xs uppercase tracking-wider">
                    {release.genre}
                  </span>
                )}
              </div>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-moonframe-text mb-4">
                {release.title}
              </h1>
              <p className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-accent">
                {release.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.1 }}
              className="flex-shrink-0"
            >
              <button
                onClick={handleBack}
                className="group inline-flex items-center gap-2 px-5 py-3 bg-moonframe-background-secondary border border-moonframe-border hover:border-moonframe-accent hover:bg-moonframe-background transition-all duration-300"
                aria-label="Back to previous page"
              >
                <ArrowLeft size={16} className="text-moonframe-text-secondary group-hover:text-moonframe-accent transition-colors" />
                <span className="font-sans text-sm uppercase tracking-wider text-moonframe-text">Back</span>
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-8">
              <div className="prose prose-invert max-w-none">
                <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-4">
                  Artist & Production
                </h3>
                <dl className="space-y-4 font-sans text-base">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                    <dt className="text-moonframe-text-secondary min-w-[140px]">Artist</dt>
                    <dd className="text-moonframe-text font-medium">{release.artist}</dd>
                  </div>
                  {release.composer && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Composer</dt>
                      <dd className="text-moonframe-text">{release.composer}</dd>
                    </div>
                  )}
                  {release.producer && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Producer</dt>
                      <dd className="text-moonframe-text">{release.producer}</dd>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                    <dt className="text-moonframe-text-secondary min-w-[140px]">Released</dt>
                    <dd className="text-moonframe-text">{new Date(release.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</dd>
                  </div>
                  {release.genre && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Genre</dt>
                      <dd className="text-moonframe-text">{release.genre}</dd>
                    </div>
                  )}
                </dl>
              </div>

              {release.tracklist && release.tracklist.length > 0 && (
                <div className="prose prose-invert max-w-none">
                  <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-6">
                    Tracklist
                  </h3>
                  <ol className="space-y-4">
                    {release.tracklist.map((track) => (
                      <li key={track.number} className="flex items-center justify-between gap-4 py-4 border-b border-moonframe-border last:border-0 group">
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                          <span className="font-sans text-sm text-moonframe-text-secondary font-mono tabular-nums shrink-0">
                            {track.number.toString().padStart(2, '0')}
                          </span>
                          <span className="font-serif text-lg text-moonframe-text truncate group-hover:text-moonframe-accent transition-colors">
                            {track.title}
                          </span>
                        </div>
                        <span className="font-sans text-sm text-moonframe-text-secondary font-mono tabular-nums shrink-0">
                          {track.duration}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <div className="aspect-square bg-moonframe-background-secondary border border-moonframe-border overflow-hidden relative group">
                  <img
                    src={release.coverImage}
                    alt={`${release.title} - Cover art`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161f1527?w=1200&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="font-serif text-white text-lg font-light tracking-wide">{release.title}</p>
                  </div>
                </div>

                <div className="space-y-3 p-6 bg-moonframe-background-secondary border border-moonframe-border">
                  <h4 className="font-sans text-xs uppercase tracking-widest text-moonframe-accent mb-4">
                    Quick Links
                  </h4>
                  <nav className="space-y-2">
                    <a
                      href="#player"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Watch Music Video
                    </a>
                    <a
                      href="#about"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      About the Music
                    </a>
                    <a
                      href="#credits"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Credits
                    </a>
                    <a
                      href="#streaming"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Streaming Platforms
                    </a>
                  </nav>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="player" className="py-20 md:py-32 px-6 bg-moonframe-background-secondary border-y border-moonframe-border" aria-labelledby="player-heading">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
            className="mb-12 text-center"
          >
            <h2 id="player-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-moonframe-text">
              Music Video
            </h2>
            <p className="font-sans text-lg text-moonframe-text-secondary mt-4 max-w-2xl mx-auto">
              Experience the visual companion to <span className="text-moonframe-text">{release.title}</span>.
            </p>
          </motion.div>

          <MediaPlayer
            mediaUrl={release.mediaUrl}
            title={`${release.title} - Official Music Video`}
            type="music"
          />
        </div>
      </section>

      <AboutRelease release={release} />

      <Credits release={release} />

      <StreamingLinks release={release} />

      <SocialLinks release={release} />

      <Footer />
    </div>
  );
}
