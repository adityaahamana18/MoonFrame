import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useScrollProgress';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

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
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const section = sectionRef.current;
      const bgImage = bgImageRef.current;
      if (!section || !bgImage) return;

      // Background parallax on scroll
      gsap.to(bgImage, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Subtitle reveal
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current, 
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.2,
            scrollTrigger: {
              trigger: subtitleRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Title reveal with character stagger
      if (titleRef.current) {
        const titleText = titleRef.current.textContent || '';
        titleRef.current.innerHTML = '';
        
        const chars = titleText.split('').map((char) => {
          const span = document.createElement('span');
          span.style.display = 'inline-block';
          span.style.willChange = 'transform, opacity';
          span.textContent = char === ' ' ? '\u00A0' : char;
          titleRef.current!.appendChild(span);
          return span;
        });

        gsap.fromTo(chars,
          { opacity: 0, y: 60, rotationX: -90 },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1.2,
            ease: 'power3.out',
            stagger: 0.04,
            delay: 0.4,
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Description reveal
      if (descriptionRef.current) {
        gsap.fromTo(descriptionRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.6,
            scrollTrigger: {
              trigger: descriptionRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // CTA reveal
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.8,
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Scroll indicator bounce
      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current.querySelector('svg'), {
          y: 10,
          duration: 1.5,
          ease: 'power2.inOut',
          repeat: -1,
          yoyo: true,
          delay: 1.2,
        });

        gsap.fromTo(scrollIndicatorRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            delay: 1.2,
            scrollTrigger: {
              trigger: scrollIndicatorRef.current,
              start: 'top 95%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef.current!);

    return () => ctx.revert();
  }, { scope: sectionRef, dependencies: [prefersReducedMotion] });

  return (
    <section
      ref={sectionRef}
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${className}`}
      aria-label="Hero section"
    >
      <div
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        <img
          ref={bgImageRef}
          src={backgroundImage}
          alt=""
          className="w-full h-full object-cover will-change-transform"
          onError={(e: any) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-moonframe-background/60 via-moonframe-background/30 to-moonframe-background/90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220%200%20256%20256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.03%22/%3E%3C/svg%3E')] opacity-50 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <p
          ref={subtitleRef}
          className="font-sans text-xs uppercase tracking-widest text-moonframe-accent mb-6"
          style={{ opacity: prefersReducedMotion ? 1 : 0 }}
        >
          {subtitle}
        </p>

        <h1
          ref={titleRef}
          className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-tight text-moonframe-text leading-none mb-8"
          style={{ opacity: prefersReducedMotion ? 1 : 0 }}
        >
          {title}
        </h1>

        <p
          ref={descriptionRef}
          className="font-sans text-base md:text-lg text-moonframe-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ opacity: prefersReducedMotion ? 1 : 0 }}
        >
          {description}
        </p>

        <div ref={ctaRef} style={{ opacity: prefersReducedMotion ? 1 : 0 }}>
          <Link
            to={ctaHref}
            className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-widest text-moonframe-text hover:text-moonframe-accent transition-colors duration-300 px-8 py-4 border border-moonframe-border hover:border-moonframe-accent rounded-none"
          >
            {ctaText}
            <ArrowDown size={18} className="transition-transform duration-300 group-hover:translate-y-1" />
          </Link>
        </div>

        <div ref={scrollIndicatorRef} className="mt-20" style={{ opacity: prefersReducedMotion ? 1 : 0 }}>
          <div className="text-moonframe-text-secondary">
            <ArrowDown size={24} />
            <p className="font-sans text-xs uppercase tracking-widest mt-2">Scroll</p>
          </div>
        </div>
      </div>
    </section>
  );
}
