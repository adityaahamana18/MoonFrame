import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { useReducedMotion } from '@/hooks/useScrollProgress';

export function NotFound() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-moonframe-background text-moonframe-text flex flex-col">
      <CustomCursor />
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-md mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
            className="mb-8"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-moonframe-accent block mb-4">
              404
            </span>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-tight text-moonframe-text leading-none">
              Not Found
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
            className="font-sans text-lg text-moonframe-text-secondary mb-10 leading-relaxed"
          >
            The universe you're looking for doesn't exist. Perhaps it hasn't been created yet, or it exists in another dimension.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-widest text-moonframe-text hover:text-moonframe-accent transition-colors duration-300 px-8 py-4 border border-moonframe-border hover:border-moonframe-accent rounded-none group"
            >
              <Home size={18} className="transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-widest text-moonframe-text-secondary hover:text-moonframe-text transition-colors duration-300 px-8 py-4 border border-moonframe-border hover:border-moonframe-accent rounded-none group"
            >
              <ArrowLeft size={18} className="transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Go Back</span>
            </button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
