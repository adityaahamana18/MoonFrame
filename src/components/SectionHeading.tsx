import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '@/hooks/useScrollProgress';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export function SectionHeading({
  label,
  title,
  description,
  className = '',
  align = 'left',
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const prefersReducedMotion = useReducedMotion();

  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
      className={`flex flex-col gap-4 ${alignClasses[align]} ${className}`}
    >
      {label && (
        <motion.span
          initial={false}
          animate={{ opacity: isInView ? 1 : 0, scale: isInView ? 1 : 0.9 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: 'easeOut', delay: 0.1 }}
          className="font-sans text-xs uppercase tracking-widest text-moonframe-accent"
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        initial={false}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: 'easeOut', delay: 0.2 }}
        className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-moonframe-text"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={false}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: 'easeOut', delay: 0.3 }}
          className="font-sans text-base md:text-lg text-moonframe-text-secondary max-w-2xl leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
