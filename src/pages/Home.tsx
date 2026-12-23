import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Film, Music } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { SectionHeading } from '@/components/SectionHeading';
import { Footer } from '@/components/Footer';
import { musicRelease } from '@/data/musicRelease';
import { filmRelease } from '@/data/filmRelease';
import { useReducedMotion } from '@/hooks/useScrollProgress';

const releases = [
  {
    ...musicRelease,
    category: 'Music',
    categoryIcon: Music,
    href: '/music',
  },
  {
    ...filmRelease,
    category: 'Film',
    categoryIcon: Film,
    href: '/film',
  },
];

export function Home() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-moonframe-background text-moonframe-text">
      <Hero
        title="MOONFRAME"
        subtitle="Every release deserves its own universe"
        description="An independent creative studio crafting immersive music and film experiences."
        ctaText="Explore Releases"
        ctaHref="/releases"
        backgroundImage="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80"
      />

      <section className="py-20 md:py-32 px-6" aria-labelledby="featured-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Featured Release"
            title={musicRelease.title}
            description={musicRelease.subtitle}
            align="left"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="mt-16 grid lg:grid-cols-2 gap-16 items-center"
          >
            <div className="relative aspect-[4/5] bg-moonframe-background-secondary overflow-hidden border border-moonframe-border">
              <img
                src={musicRelease.heroImage}
                alt={`${musicRelease.title} - Album artwork`}
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-1000 ease-out"
                loading="eager"
              />
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <span className="font-sans text-xs uppercase tracking-widest text-moonframe-accent">
                  Music Release
                </span>
                <span className="font-sans text-xs uppercase tracking-wider text-moonframe-text-secondary">
                  {new Date(musicRelease.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                </span>
              </div>

              <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-moonframe-text">
                {musicRelease.title}
              </h3>

              <p className="font-sans text-lg leading-relaxed text-moonframe-text-secondary max-w-xl">
                {musicRelease.description}
              </p>

              <Link
                to="/music"
                className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-widest text-moonframe-text hover:text-moonframe-accent transition-colors duration-300 px-8 py-4 border border-moonframe-border hover:border-moonframe-accent rounded-none group"
              >
                Listen Now
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 bg-moonframe-background-secondary border-y border-moonframe-border" aria-labelledby="releases-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="All Releases"
            title="Music & Film"
            description="Explore our complete catalog of music releases and short films."
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="mt-16 grid md:grid-cols-2 gap-8"
          >
            {releases.map((release) => (
              <Link
                key={release.id}
                to={release.href}
                className="group relative aspect-[4/5] bg-moonframe-background overflow-hidden border border-moonframe-border hover:border-moonframe-accent/50 transition-colors duration-300"
                aria-label={`View ${release.title} - ${release.category} release`}
              >
                <motion.div
                  initial={false}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut' }}
                  className="absolute inset-0"
                >
                  <img
                    src={release.heroImage}
                    alt={`${release.title} - ${release.category} artwork`}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-moonframe-background/90 via-moonframe-background/20 to-transparent" />
                </motion.div>

                <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <release.categoryIcon size={14} className="text-moonframe-accent" aria-hidden="true" />
                    <span className="font-sans text-xs uppercase tracking-widest text-moonframe-accent">
                      {release.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light tracking-tight text-moonframe-text mb-2 group-hover:text-moonframe-accent transition-colors duration-300">
                    {release.title}
                  </h3>
                  <p className="font-sans text-sm text-moonframe-text-secondary mb-4">
                    {release.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-moonframe-text-secondary group-hover:text-moonframe-accent transition-colors duration-300">
                    Explore
                    <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.4 }}
            className="mt-16 text-center"
          >
            <Link
              to="/releases"
              className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-widest text-moonframe-text hover:text-moonframe-accent transition-colors duration-300 px-8 py-4 border border-moonframe-border hover:border-moonframe-accent rounded-none"
            >
              View All Releases
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6" aria-labelledby="studio-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="About MOONFRAME"
            title="Independent Creative Studio"
            description="We believe every release deserves its own universe — a dedicated space where music and film can exist on their own terms, free from algorithmic pressure and commercial compromise."
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="mt-16 grid md:grid-cols-3 gap-8 text-center"
          >
            {[
              {
                icon: Music,
                title: 'Music',
                description: 'Original compositions, albums, and sound experiences crafted with intention.',
              },
              {
                icon: Film,
                title: 'Film',
                description: 'Short films and cinematic concepts exploring visual storytelling.',
              },
              {
                icon: Play,
                title: 'Experience',
                description: 'Immersive digital release pages designed as destinations, not landing pages.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut', delay: 0.1 + index * 0.1 }}
                className="space-y-4 p-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-moonframe-background-secondary border border-moonframe-border rounded-full mb-4">
                  <item.icon size={24} className="text-moonframe-accent" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-light tracking-tight text-moonframe-text">
                  {item.title}
                </h3>
                <p className="font-sans text-base text-moonframe-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
