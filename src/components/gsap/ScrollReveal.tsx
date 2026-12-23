import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  trigger?: Element | string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  once?: boolean;
  onComplete?: () => void;
}

export function ScrollReveal({
  children,
  className = '',
  direction = 'up',
  distance = 50,
  duration = 1,
  delay = 0,
  stagger = 0,
  ease = 'power3.out',
  trigger,
  start = 'top 85%',
  end = 'bottom 15%',
  scrub = false,
  once = false,
  onComplete,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<HTMLElement[]>([]);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      if (!container) return;

      const elements = Array.from(container.children) as HTMLElement[];
      elementsRef.current = elements;

      if (elements.length === 0) return;

      const getTranslate = (dir: string, dist: number) => {
        switch (dir) {
          case 'up': return { y: dist };
          case 'down': return { y: -dist };
          case 'left': return { x: dist };
          case 'right': return { x: -dist };
          default: return { y: dist };
        }
      };

      const initialState = {
        opacity: 0,
        ...getTranslate(direction, distance),
      };

      const finalState = {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        ease,
        stagger,
        delay,
        onComplete,
      };

      if (scrub) {
        gsap.fromTo(elements, initialState, {
          ...finalState,
          scrollTrigger: {
            trigger: trigger || container,
            start,
            end,
            scrub,
            toggleActions: 'play none none reverse',
          },
        });
      } else {
        gsap.fromTo(elements, initialState, {
          ...finalState,
          scrollTrigger: {
            trigger: trigger || container,
            start,
            end,
            toggleActions: 'play none none reverse',
            once,
          },
        });
      }
    }, containerRef.current!);

    return () => ctx.revert();
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

interface ScrollRevealItemProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
  delay?: number;
}

export function ScrollRevealItem({
  children,
  className = '',
  index = 0,
  delay = 0,
}: ScrollRevealItemProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const el = elementRef.current;
      if (!el) return;

      gsap.fromTo(el, { opacity: 0, y: 50 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: delay + index * 0.1,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, elementRef.current!);

    return () => ctx.revert();
  }, { scope: elementRef });

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: 'vertical' | 'horizontal';
}

export function Parallax({
  children,
  className = '',
  speed = 0.5,
  direction = 'vertical',
}: ParallaxProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const el = elementRef.current;
      if (!el) return;

      gsap.to(el, {
        yPercent: direction === 'vertical' ? -50 * speed : 0,
        xPercent: direction === 'horizontal' ? -50 * speed : 0,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, elementRef.current!);

    return () => ctx.revert();
  }, { scope: elementRef });

  return (
    <div ref={elementRef} className={`relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

interface PinProps {
  children: React.ReactNode;
  className?: string;
  height?: string;
  pinSpacing?: boolean;
}

export function Pin({
  children,
  className = '',
  height = '300vh',
  pinSpacing = true,
}: PinProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const el = elementRef.current;
      if (!el) return;

      const h = parseInt(height.replace('vh', ''), 10);
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: `+=${h * window.innerHeight / 100}px`,
        pin: true,
        pinSpacing,
        anticipatePin: 1,
      });
    }, elementRef.current!);

    return () => ctx.revert();
  }, { scope: elementRef });

  return (
    <div ref={elementRef} className={className} style={{ height }}>
      {children}
    </div>
  );
}

interface HorizontalScrollProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export function HorizontalScroll({
  children,
  className = '',
  speed = 1,
}: HorizontalScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      const content = contentRef.current;
      if (!container || !content) return;

      const scrollWidth = content.scrollWidth - container.clientWidth;

      gsap.to(content, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: `+=${scrollWidth * speed}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, containerRef.current!);

    return () => ctx.revert();
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={`relative ${className}`} style={{ overflow: 'hidden' }}>
      <div ref={contentRef} className="flex gap-8 md:gap-16 will-change-transform">
        {children}
      </div>
    </div>
  );
}