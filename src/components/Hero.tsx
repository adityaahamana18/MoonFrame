import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useScrollProgress';

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  backgroundImage?: string;
  className?: string;
}

export function Hero({
  title = 'MOONFRAME',
  subtitle = 'Every release deserves its own universe',
  description = 'An independent creative studio crafting immersive music and film experiences.',
  ctaText = 'Explore Releases',
  ctaHref = '/releases',
  backgroundImage = 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80',
  className = '',
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${className}`}
      aria-label="Hero section"
    >
      <div
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        <motion.img
          src={backgroundImage}
          alt=""
          className="w-full h-full object-cover"
          initial={false}
          animate={{ scale: prefersReducedMotion ? 1 : 1.05 }}
          transition={{ duration: 30, ease: 'linear' }}
          style={{ willChange: 'transform' }}
          onError={(e: any) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-moonframe-background/60 via-moonframe-background/30 to-moonframe-background/90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220%200%20256%20256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.03%22/%3E%3C/svg%3E')] opacity-50 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1, ease: 'easeOut', delay: 0.2 }}
        >
          <p className="font-sans text-xs uppercase tracking-widest text-moonframe-accent mb-6">
            {subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1, ease: 'easeOut', delay: 0.4 }}
        >
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-tight text-moonframe-text leading-none mb-8">
            {title}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1, ease: 'easeOut', delay: 0.6 }}
        >
          <p className="font-sans text-base md:text-lg text-moonframe-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.8 }}
        >
          <Link
            to={ctaHref}
            className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-widest text-moonframe-text hover:text-moonframe-accent transition-colors duration-300 px-8 py-4 border border-moonframe-border hover:border-moonframe-accent rounded-none"
          >
            {ctaText}
            <ArrowDown size={18} className="transition-transform duration-300 group-hover:translate-y-1" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1, ease: 'easeOut', delay: 1.2 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: prefersReducedMotion ? 0 : 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-moonframe-text-secondary"
          >
            <ArrowDown size={24} />
            <p className="font-sans text-xs uppercase tracking-widest mt-2">Scroll</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
