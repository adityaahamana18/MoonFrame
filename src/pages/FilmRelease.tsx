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
import { filmRelease } from '@/data/filmRelease';
import { useReducedMotion } from '@/hooks/useScrollProgress';

export function FilmRelease() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const release = filmRelease;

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
        ctaText="Watch Trailer"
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
                  Short Film
                </span>
                <span className="font-sans text-xs uppercase tracking-wider text-moonframe-text-secondary">
                  {new Date(release.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                {release.genre && (
                  <span className="px-3 py-1 bg-moonframe-background-secondary border border-moonframe-border text-moonframe-text-secondary font-sans text-xs uppercase tracking-wider">
                    {release.genre}
                  </span>
                )}
                <span className="px-3 py-1 bg-moonframe-background-secondary border border-moonframe-border text-moonframe-text-secondary font-sans text-xs uppercase tracking-wider">
                  {release.runtime}
                </span>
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
                  Film Details
                </h3>
                <dl className="space-y-4 font-sans text-base">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                    <dt className="text-moonframe-text-secondary min-w-[140px]">Director</dt>
                    <dd className="text-moonframe-text font-medium">{release.director}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                    <dt className="text-moonframe-text-secondary min-w-[140px]">Runtime</dt>
                    <dd className="text-moonframe-text">{release.runtime}</dd>
                  </div>
                  {release.genre && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Genre</dt>
                      <dd className="text-moonframe-text">{release.genre}</dd>
                    </div>
                  )}
                  {release.cinematographer && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Cinematographer</dt>
                      <dd className="text-moonframe-text">{release.cinematographer}</dd>
                    </div>
                  )}
                  {release.editor && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Editor</dt>
                      <dd className="text-moonframe-text">{release.editor}</dd>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                    <dt className="text-moonframe-text-secondary min-w-[140px]">Released</dt>
                    <dd className="text-moonframe-text">{new Date(release.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</dd>
                  </div>
                </dl>
              </div>

              <div className="prose prose-invert max-w-none">
                <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-4">
                  Cast
                </h3>
                <ul className="space-y-3">
                  {release.cast.map((member, index) => (
                    <li key={index} className="flex items-center gap-4 py-3 border-b border-moonframe-border last:border-0">
                      <span className="font-sans text-sm text-moonframe-text-secondary min-w-[120px] shrink-0">
                        {member.role}
                      </span>
                      <span className="font-serif text-lg text-moonframe-text">
                        {member.actor}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <div className="aspect-[2/3] bg-moonframe-background-secondary border border-moonframe-border overflow-hidden relative group">
                  <img
                    src={release.coverImage}
                    alt={`${release.title} - Film poster`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80';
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
                      Watch Trailer
                    </a>
                    <a
                      href="#about"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Synopsis & Director's Note
                    </a>
                    <a
                      href="#credits"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Full Credits
                    </a>
                    <a
                      href="#streaming"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Viewing Platforms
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
              Official Trailer
            </h2>
            <p className="font-sans text-lg text-moonframe-text-secondary mt-4 max-w-2xl mx-auto">
              Experience the cinematic world of <span className="text-moonframe-text">{release.title}</span>.
            </p>
          </motion.div>

          <MediaPlayer
            mediaUrl={release.mediaUrl}
            title={`${release.title} - Official Trailer`}
            type="film"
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
