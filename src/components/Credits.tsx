import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '@/hooks/useScrollProgress';
import type { Release } from '@/types/release';

interface CreditsProps {
  release: Release;
  className?: string;
}

export function Credits({ release, className = '' }: CreditsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const prefersReducedMotion = useReducedMotion();

  const groupedCredits = release.credits.reduce((acc, credit) => {
    if (!acc[credit.role]) {
      acc[credit.role] = [];
    }
    acc[credit.role].push(credit.name);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <section
      ref={ref}
      className={`py-20 md:py-32 px-6 bg-moonframe-background-secondary border-y border-moonframe-border ${className}`}
      aria-labelledby="credits-heading"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 id="credits-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-moonframe-text">
            Credits
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {Object.entries(groupedCredits).map(([role, names], index) => (
            <motion.div
              key={role}
              initial={false}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut', delay: 0.1 + index * 0.05 }}
              className="space-y-3"
            >
              <dt className="font-sans text-xs uppercase tracking-widest text-moonframe-accent">
                {role}
              </dt>
              <dd className="font-serif text-lg text-moonframe-text leading-relaxed">
                {names.join(', ')}
              </dd>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
