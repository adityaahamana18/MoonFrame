import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '@/hooks/useScrollProgress';
import type { Release } from '@/types/release';

interface AboutReleaseProps {
  release: Release;
  className?: string;
}

export function AboutRelease({ release, className = '' }: AboutReleaseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      ref={ref}
      className={`py-20 md:py-32 px-6 ${className}`}
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
          className="mb-12"
        >
          <h2 id="about-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-moonframe-text">
            About the {release.type === 'music' ? 'Music' : 'Film'}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.1 }}
            className="space-y-8"
          >
            <div className="prose prose-invert max-w-none">
              <p className="font-sans text-lg leading-relaxed text-moonframe-text-secondary mb-6">
                {release.description}
              </p>

              {release.type === 'music' && (
                <>
                  <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-4">
                    Creative Vision
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-moonframe-text-secondary mb-6">
                    Composed as a meditation on the spaces between notes, where silence becomes its own instrument.
                    Each track unfolds like a scene from an unwritten film, inviting the listener to project their own
                    narrative onto the sonic landscape. The album explores themes of memory, distance, and the quiet
                    moments that define us.
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-4">
                    Production Notes
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-moonframe-text-secondary">
                    Recorded across multiple sessions in analogue and digital spaces. The production embraces
                    imperfection — tape hiss, room tone, and the natural resonance of instruments recorded in
                    unconventional spaces. Mastered for both intimate headphone listening and immersive spatial audio.
                  </p>
                </>
              )}

              {release.type === 'film' && (
                <>
                  <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-4">
                    Director's Statement
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-moonframe-text-secondary mb-6">
                    "In a world where moments dissolve like breath on glass, one keeper tends to the final lighthouse —
                    a beacon not for ships, but for memories themselves. As the light dims, the boundary between past
                    and present dissolves, revealing that some stories are never truly lost, only waiting to be
                    remembered."
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-4">
                    Production Notes
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-moonframe-text-secondary">
                    Shot on location over 12 nights using a combination of digital cinema and vintage anamorphic lenses.
                    The film employs practical lighting and in-camera effects wherever possible. The score was composed
                    in parallel with the edit, allowing image and sound to develop in dialogue.
                  </p>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-moonframe-background-secondary rounded-none overflow-hidden border border-moonframe-border relative group">
              {release.heroImage ? (
                <>
                  <img
                    src={release.heroImage}
                    alt={`${release.title}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      console.error('Image failed to load:', release.heroImage);
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="font-serif text-white text-lg font-light tracking-wide">{release.title}</p>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-moonframe-background-secondary text-moonframe-text-secondary p-6 text-center">
                  <p className="font-serif text-lg mb-2">{release.title}</p>
                  <p className="font-sans text-xs uppercase tracking-widest">Image Unavailable</p>
                </div>
              )}
            </div>
            <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-moonframe-background border border-moonframe-border p-6 md:p-8 max-w-xs">
              <p className="font-sans text-xs uppercase tracking-widest text-moonframe-accent mb-2">
                {release.type === 'music' ? 'Release Details' : 'Film Details'}
              </p>
              <dl className="space-y-3 font-sans text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-moonframe-text-secondary">Released</dt>
                  <dd className="text-moonframe-text text-right">{new Date(release.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</dd>
                </div>
                {release.type === 'music' && (
                  <>
                    <div className="flex justify-between gap-4">
                      <dt className="text-moonframe-text-secondary">Artist</dt>
                      <dd className="text-moonframe-text text-right">{(release as any).artist}</dd>
                    </div>
                    {(release as any).genre && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-moonframe-text-secondary">Genre</dt>
                        <dd className="text-moonframe-text text-right">{(release as any).genre}</dd>
                      </div>
                    )}
                    {(release as any).tracklist && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-moonframe-text-secondary">Tracks</dt>
                        <dd className="text-moonframe-text text-right">{(release as any).tracklist.length}</dd>
                      </div>
                    )}
                  </>
                )}
                {release.type === 'film' && (
                  <>
                    <div className="flex justify-between gap-4">
                      <dt className="text-moonframe-text-secondary">Director</dt>
                      <dd className="text-moonframe-text text-right">{(release as any).director}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-moonframe-text-secondary">Runtime</dt>
                      <dd className="text-moonframe-text text-right">{(release as any).runtime}</dd>
                    </div>
                    {(release as any).genre && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-moonframe-text-secondary">Genre</dt>
                        <dd className="text-moonframe-text text-right">{(release as any).genre}</dd>
                      </div>
                    )}
                  </>
                )}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
