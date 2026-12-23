import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useScrollProgress';

interface CinematicIntroProps {
  onComplete?: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [stage, setStage] = useState<'text' | 'bg' | 'complete'>('text');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Check if intro has already been played in this session
    const hasSeenIntro = sessionStorage.getItem('moonframe_intro_seen');
    if (hasSeenIntro) {
      setStage('complete');
      onComplete?.();
      return;
    }

    if (prefersReducedMotion) {
      sessionStorage.setItem('moonframe_intro_seen', 'true');
      setStage('complete');
      onComplete?.();
      return;
    }

    // Timeline for cinematic intro
    const timer1 = setTimeout(() => {
      setStage('bg');
    }, 2000); // Reveal background after text setup

    const timer2 = setTimeout(() => {
      setStage('complete');
      sessionStorage.setItem('moonframe_intro_seen', 'true');
      onComplete?.();
    }, 4000); // Complete and fade out intro overlay

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete, prefersReducedMotion]);

  if (stage === 'complete') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        className="fixed inset-0 z-[10000] flex items-center justify-center bg-black overflow-hidden pointer-events-none"
      >
        {/* Subtle Film Grain Texture */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220%200%20256%20256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.05%22/%3E%3C/svg%3E')] opacity-70" />

        {/* Cinematic Background Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: stage === 'bg' ? 0.3 : 0, scale: stage === 'bg' ? 1 : 1.1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80"
            alt="Cinematic intro background"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Wordmark Reveal */}
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, letterSpacing: '0.2em', y: 10 }}
            animate={{
              opacity: 1,
              letterSpacing: stage === 'bg' ? '0.5em' : '0.3em',
              y: 0,
            }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="font-serif text-5xl md:text-7xl lg:text-9xl text-moonframe-text uppercase tracking-widest font-light"
          >
            MOONFRAME
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: stage === 'bg' ? 0.8 : 0, y: stage === 'bg' ? 0 : 10 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-sans text-xs md:text-sm uppercase tracking-widest text-moonframe-accent mt-4"
          >
            Studio Premiere
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
