import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { SectionHeading } from '@/components/SectionHeading';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { Music, Film, Sparkles, Heart } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useScrollProgress';

const values = [
  {
    icon: Sparkles,
    title: 'Artistic Integrity',
    description: 'We prioritize creative vision over commercial metrics. Every project is given the time and space to develop its own identity.',
  },
  {
    icon: Heart,
    title: 'Craftsmanship',
    description: 'From composition to color grading, we obsess over details that most would miss. Quality is not negotiable.',
  },
  {
    icon: Music,
    title: 'Music as Cinema',
    description: 'We treat music releases with the same narrative care as films — each album is a story with its own visual language.',
  },
  {
    icon: Film,
    title: 'Film as Music',
    description: 'Our films are scored from conception. Sound and image are inseparable collaborators in storytelling.',
  },
];

const team = [
  { name: 'L. Argent', role: 'Founder / Creative Director' },
  { name: 'A. Nocturne', role: 'Composer / Music Director' },
  { name: 'M. Aurelius', role: 'Producer / Sound Design' },
  { name: 'R. Lumière', role: 'Cinematographer' },
  { name: 'S. Montage', role: 'Editor' },
  { name: 'MOONFRAME Collective', role: 'Creative Studio' },
];

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-moonframe-background text-moonframe-text">
      <CustomCursor />
      <Navbar />

      <Hero
        title="About"
        subtitle="Independent Creative Studio"
        description="MOONFRAME was founded on a simple belief: every release deserves its own universe."
        ctaText=""
        ctaHref="#"
        backgroundImage="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80"
        className="min-h-[60vh]"
      />

      <section className="py-20 md:py-32 px-6" aria-labelledby="philosophy-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Our Philosophy"
            title="Every Release Deserves Its Own Universe"
            description="In an era of infinite content and algorithmic feeds, we create destinations. Not landing pages. Not thumbnails. Complete, immersive worlds where music and film can breathe, unfold, and be experienced on their own terms."
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut', delay: 0.1 + index * 0.1 }}
                className="space-y-4 p-6"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-moonframe-background-secondary border border-moonframe-border rounded-full mb-4">
                  <value.icon size={24} className="text-moonframe-accent" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl font-light tracking-tight text-moonframe-text">
                  {value.title}
                </h3>
                <p className="font-sans text-base text-moonframe-text-secondary leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 bg-moonframe-background-secondary border-y border-moonframe-border" aria-labelledby="work-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="What We Do"
            title="Music & Film"
            description="We work across two disciplines, but our approach is unified: cinematic storytelling through sound and image."
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="mt-16 grid md:grid-cols-2 gap-16"
          >
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <Music size={24} className="text-moonframe-accent" aria-hidden="true" />
                <h3 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-moonframe-text">
                  Music Releases
                </h3>
              </div>
              <p className="font-sans text-lg leading-relaxed text-moonframe-text-secondary">
                Original albums, EPs, and sound experiences. Each music release receives a dedicated cinematic page —
                with music video, tracklist, credits, streaming links, and the creative context behind the work.
                We treat music not as content, but as cinema for the ears.
              </p>
              <ul className="space-y-3 font-sans text-base text-moonframe-text-secondary">
                <li className="flex items-center gap-3">▸ Original compositions & albums</li>
                <li className="flex items-center gap-3">▸ Cinematic music videos</li>
                <li className="flex items-center gap-3">▸ Spatial & immersive audio</li>
                <li className="flex items-center gap-3">▸ Physical & digital distribution</li>
              </ul>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <Film size={24} className="text-moonframe-accent" aria-hidden="true" />
                <h3 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-moonframe-text">
                  Short Films
                </h3>
              </div>
              <p className="font-sans text-lg leading-relaxed text-moonframe-text-secondary">
                Narrative short films and cinematic concepts. Each film premiere gets its own immersive page —
                with trailer, synopsis, director's statement, full cast & crew credits, and official viewing links.
                We build digital premieres that feel like cinema.
              </p>
              <ul className="space-y-3 font-sans text-base text-moonframe-text-secondary">
                <li className="flex items-center gap-3">▸ Narrative short films</li>
                <li className="flex items-center gap-3">▸ Cinematic concepts & proofs</li>
                <li className="flex items-center gap-3">▸ Original scores composed in-house</li>
                <li className="flex items-center gap-3">▸ Festival & digital distribution</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="The Collective"
            title="MOONFRAME Collective"
            description="A fluid group of composers, filmmakers, designers, and craftspeople united by a commitment to artistic integrity."
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut', delay: 0.1 + index * 0.05 }}
                className="text-center p-6"
              >
                <div className="w-24 h-24 mx-auto mb-4 bg-moonframe-background-secondary border border-moonframe-border rounded-full flex items-center justify-center">
                  <span className="font-serif text-2xl font-light text-moonframe-accent">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-light tracking-tight text-moonframe-text">
                  {member.name}
                </h3>
                <p className="font-sans text-sm text-moonframe-text-secondary mt-1">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 bg-moonframe-background-secondary border-y border-moonframe-border text-center" aria-labelledby="contact-heading">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            label="Get in Touch"
            title="Work With Us"
            description="We're always open to conversations about new projects, collaborations, and creative partnerships."
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="mt-12"
          >
            <a
              href="mailto:hello@moonframe.studio"
              className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-widest text-moonframe-text hover:text-moonframe-accent transition-colors duration-300 px-8 py-4 border border-moonframe-border hover:border-moonframe-accent rounded-none"
            >
              Start a Conversation
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
