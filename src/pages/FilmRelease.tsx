import { useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { MediaPlayer } from '@/components/MediaPlayer';
import { AboutRelease } from '@/components/AboutRelease';
import { Credits } from '@/components/Credits';
import { StreamingLinks } from '@/components/StreamingLinks';
import { SocialLinks } from '@/components/SocialLinks';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { filmRelease } from '@/data/filmRelease';
import { useReducedMotion } from '@/hooks/useScrollProgress';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export function FilmRelease() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const release = filmRelease;
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const filmDetailsRef = useRef<HTMLDivElement>(null);
  const castRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const quickLinksRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLElement>(null);
  const playerTitleRef = useRef<HTMLHeadingElement>(null);
  const playerDescRef = useRef<HTMLParagraphElement>(null);
  const backButtonRef = useRef<HTMLDivElement>(null);

  const handleBack = () => {
    navigate(-1);
  };

  // GSAP ScrollTrigger animations
  useGSAP(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        [titleRef, subtitleRef, infoRef, filmDetailsRef, castRef, coverRef, quickLinksRef, playerTitleRef, playerDescRef, backButtonRef].forEach(ref => {
          if (ref.current) {
            gsap.set(ref.current, { opacity: 1, y: 0 });
          }
        });
        return;
      }

      // Title reveal with char stagger
      if (titleRef.current) {
        const text = titleRef.current.textContent || '';
        titleRef.current.innerHTML = '';
        const chars = text.split('').map((char) => {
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
            stagger: 0.03,
            delay: 0.2,
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Subtitle reveal
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.1,
            scrollTrigger: {
              trigger: subtitleRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Back button
      if (backButtonRef.current) {
        gsap.fromTo(backButtonRef.current,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.1,
            scrollTrigger: {
              trigger: backButtonRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Info grid items stagger
      const infoItems = [filmDetailsRef, castRef, coverRef, quickLinksRef].filter(r => r.current);
      gsap.fromTo(infoItems.map(r => r.current!),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          delay: 0.3,
          scrollTrigger: {
            trigger: infoRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Player section
      if (playerTitleRef.current) {
        gsap.fromTo(playerTitleRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: playerTitleRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (playerDescRef.current) {
        gsap.fromTo(playerDescRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.1,
            scrollTrigger: {
              trigger: playerDescRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Parallax on cover image
      if (coverRef.current) {
        const img = coverRef.current.querySelector('img');
        if (img) {
          gsap.to(img, {
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: coverRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        }
      }
    }, sectionRef.current!);

    return () => ctx.revert();
  }, { scope: sectionRef, dependencies: [prefersReducedMotion] });

  return (
    <div className="min-h-screen bg-moonframe-background text-moonframe-text">
      <CustomCursor />
      <Navbar />

      <Hero
        title={release.title}
        subtitle={release.subtitle}
        description={release.description}
        ctaText="Watch Trailer"
        ctaHref="#player"
        backgroundImage={release.heroImage}
        className="pt-20"
      />

      <section ref={sectionRef} id="info" className="py-20 md:py-32 px-6" aria-labelledby="release-info-heading">
        <div className="max-w-7xl mx-auto">
          <div ref={infoRef} className="flex items-start justify-between gap-8 mb-16">
            <div className="flex-1" style={{ opacity: prefersReducedMotion ? 1 : 0 }}>
              <div className="flex items-center gap-4 mb-6">
                <span className="font-sans text-xs uppercase tracking-widest text-moonframe-accent">
                  Short Film
                </span>
                <span className="font-sans text-xs uppercase tracking-wider text-moonframe-text-secondary">
                  {new Date(release.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                {release.genre && (
                  <span className="px-3 py-1 bg-moonframe-background-secondary border border-moonframe-border text-moonframe-text-secondary font-sans text-xs uppercase tracking-wider">
                    {release.genre}
                  </span>
                )}
                <span className="px-3 py-1 bg-moonframe-background-secondary border border-moonframe-border text-moonframe-text-secondary font-sans text-xs uppercase tracking-wider">
                  {release.runtime}
                </span>
              </div>
              <h1
                ref={titleRef}
                className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-moonframe-text mb-4"
              >
                {release.title}
              </h1>
              <p
                ref={subtitleRef}
                className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-accent"
              >
                {release.subtitle}
              </p>
            </div>

            <div ref={backButtonRef} className="flex-shrink-0" style={{ opacity: prefersReducedMotion ? 1 : 0 }}>
              <button
                onClick={handleBack}
                className="group inline-flex items-center gap-2 px-5 py-3 bg-moonframe-background-secondary border border-moonframe-border hover:border-moonframe-accent hover:bg-moonframe-background transition-all duration-300"
                aria-label="Back to previous page"
              >
                <ArrowLeft size={16} className="text-moonframe-text-secondary group-hover:text-moonframe-accent transition-colors" />
                <span className="font-sans text-sm uppercase tracking-wider text-moonframe-text">Back</span>
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div ref={filmDetailsRef} className="prose prose-invert max-w-none" style={{ opacity: prefersReducedMotion ? 1 : 0 }}>
                <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-4">
                  Film Details
                </h3>
                <dl className="space-y-4 font-sans text-base">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                    <dt className="text-moonframe-text-secondary min-w-[140px]">Director</dt>
                    <dd className="text-moonframe-text font-medium">{release.director}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                    <dt className="text-moonframe-text-secondary min-w-[140px]">Runtime</dt>
                    <dd className="text-moonframe-text">{release.runtime}</dd>
                  </div>
                  {release.genre && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Genre</dt>
                      <dd className="text-moonframe-text">{release.genre}</dd>
                    </div>
                  )}
                  {release.cinematographer && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Cinematographer</dt>
                      <dd className="text-moonframe-text">{release.cinematographer}</dd>
                    </div>
                  )}
                  {release.editor && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                      <dt className="text-moonframe-text-secondary min-w-[140px]">Editor</dt>
                      <dd className="text-moonframe-text">{release.editor}</dd>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-4 border-b border-moonframe-border">
                    <dt className="text-moonframe-text-secondary min-w-[140px]">Released</dt>
                    <dd className="text-moonframe-text">{new Date(release.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</dd>
                  </div>
                </dl>
              </div>

              <div ref={castRef} className="prose prose-invert max-w-none" style={{ opacity: prefersReducedMotion ? 1 : 0 }}>
                <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-moonframe-text mb-4">
                  Cast
                </h3>
                <ul className="space-y-3">
                  {release.cast.map((member, index) => (
                    <li key={index} className="flex items-center gap-4 py-3 border-b border-moonframe-border last:border-0">
                      <span className="font-sans text-sm text-moonframe-text-secondary min-w-[120px] shrink-0">
                        {member.role}
                      </span>
                      <span className="font-serif text-lg text-moonframe-text">
                        {member.actor}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <div ref={coverRef} className="aspect-[2/3] bg-moonframe-background-secondary border border-moonframe-border overflow-hidden relative group">
                  <img
                    src={release.coverImage}
                    alt={`${release.title} - Film poster`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="font-serif text-white text-lg font-light tracking-wide">{release.title}</p>
                  </div>
                </div>

                <div ref={quickLinksRef} className="space-y-3 p-6 bg-moonframe-background-secondary border border-moonframe-border" style={{ opacity: prefersReducedMotion ? 1 : 0 }}>
                  <h4 className="font-sans text-xs uppercase tracking-widest text-moonframe-accent mb-4">
                    Quick Links
                  </h4>
                  <nav className="space-y-2">
                    <a
                      href="#player"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Watch Trailer
                    </a>
                    <a
                      href="#about"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Synopsis & Director's Note
                    </a>
                    <a
                      href="#credits"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Full Credits
                    </a>
                    <a
                      href="#streaming"
                      className="block font-sans text-sm text-moonframe-text-secondary hover:text-moonframe-text transition-colors"
                    >
                      Viewing Platforms
                    </a>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={playerRef} id="player" className="py-20 md:py-32 px-6 bg-moonframe-background-secondary border-y border-moonframe-border" aria-labelledby="player-heading">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h2
              ref={playerTitleRef}
              id="player-heading"
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-moonframe-text"
              style={{ opacity: prefersReducedMotion ? 1 : 0 }}
            >
              Official Trailer
            </h2>
            <p
              ref={playerDescRef}
              className="font-sans text-lg text-moonframe-text-secondary mt-4 max-w-2xl mx-auto"
              style={{ opacity: prefersReducedMotion ? 1 : 0 }}
            >
              Experience the cinematic world of <span className="text-moonframe-text">{release.title}</span>.
            </p>
          </div>

          <MediaPlayer
            mediaUrl={release.mediaUrl}
            title={`${release.title} - Official Trailer`}
            type="film"
          />
        </div>
      </section>

      <AboutRelease release={release} />

      <Credits release={release} />

      <StreamingLinks release={release} />

      <SocialLinks release={release} />

      <Footer />
    </div>
  );
}
