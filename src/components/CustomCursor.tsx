import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useScrollProgress';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [cursorStyle, setCursorStyle] = useState({ x: 0, y: 0 });
  const [followerStyle, setFollowerStyle] = useState({ x: 0, y: 0 });
  const [isClicking, setIsClicking] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const animationRef = useRef<number>();

  useEffect(() => {
    setIsDesktop(window.innerWidth >= 1024);
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isDesktop) {
      return;
    }

    document.body.style.cursor = 'none';
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setCursorStyle({ x: e.clientX, y: e.clientY });
    };

    const animateFollower = () => {
      setFollowerStyle((prev) => ({
        x: prev.x + (cursorStyle.x - prev.x) * 0.15,
        y: prev.y + (cursorStyle.y - prev.y) * 0.15,
      }));
      animationRef.current = requestAnimationFrame(animateFollower);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    animateFollower();

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [prefersReducedMotion, cursorStyle.x, cursorStyle.y]);

  if (!isVisible || prefersReducedMotion || !isDesktop) {
    return null;
  }

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-1.5 h-1.5 bg-moonframe-accent rounded-full mix-blend-difference"
        style={{
          transform: `translate(${cursorStyle.x}px, ${cursorStyle.y}px) translate(-50%, -50%) scale(${isClicking ? 0.5 : 1})`,
        }}
        transition={{ duration: 0 }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] w-32 h-32 border border-moonframe-accent/40 rounded-full mix-blend-difference"
        style={{
          transform: `translate(${followerStyle.x}px, ${followerStyle.y}px) translate(-50%, -50%)`,
        }}
      />
    </>
  );
}
