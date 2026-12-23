import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home } from '@/pages/Home';
import { MusicRelease } from '@/pages/MusicRelease';
import { FilmRelease } from '@/pages/FilmRelease';
import { Releases } from '@/pages/Releases';
import { About } from '@/pages/About';
import { NotFound } from '@/pages/NotFound';
import { ScrollToTop } from '@/components/ScrollToTop';
import { CinematicIntro } from '@/components/CinematicIntro';
import { useReducedMotion } from '@/hooks/useScrollProgress';

function AppRoutes() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <CinematicIntro />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeInOut' }}
            >
              <Home />
            </motion.div>
          }
        />
        <Route
          path="/music"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeInOut' }}
            >
              <MusicRelease />
            </motion.div>
          }
        />
        <Route
          path="/film"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeInOut' }}
            >
              <FilmRelease />
            </motion.div>
          }
        />
        <Route
          path="/releases"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeInOut' }}
            >
              <Releases />
            </motion.div>
          }
        />
        <Route
          path="/about"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeInOut' }}
            >
              <About />
            </motion.div>
          }
        />
        <Route
          path="*"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeInOut' }}
            >
              <NotFound />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
