import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '@/hooks/useScrollProgress';
import { Share2, ExternalLink } from 'lucide-react';
import type { Release } from '@/types/release';

const socialIcons: Record<string, React.ReactNode> = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 7.693 0 12 0 12s0 4.307.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 16.307 24 12 24 12s0-4.307-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
};

interface SocialLinksProps {
  release: Release;
  className?: string;
}

export function SocialLinks({ release, className = '' }: SocialLinksProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const prefersReducedMotion = useReducedMotion();

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `Check out ${release.title} by MOONFRAME`;

  const handleShare = async (platform: string) => {
    const urls: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      instagram: shareUrl,
      youtube: shareUrl,
    };
    if (platform === 'twitter' && urls.twitter) {
      window.open(urls.twitter, '_blank', 'noopener,noreferrer');
    } else if (navigator.share) {
      try {
        await navigator.share({ title: release.title, text: shareText, url: shareUrl });
      } catch {}
    }
  };

  return (
    <section
      ref={ref}
      className={`py-20 md:py-32 px-6 border-t border-moonframe-border ${className}`}
      aria-labelledby="social-heading"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
          className="mb-12"
        >
          <h2 id="social-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-moonframe-text">
            Share & Follow
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.1 }}
          className="flex flex-wrap items-center gap-4 mb-12"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-moonframe-text-secondary">
            Follow MOONFRAME
          </span>
          {release.socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 bg-moonframe-background-secondary border border-moonframe-border hover:border-moonframe-accent hover:bg-moonframe-background transition-all duration-300 rounded-full"
              aria-label={`${link.platform} - Opens in new tab`}
            >
              <span className="text-moonframe-text-secondary group-hover:text-moonframe-accent transition-colors">
                {socialIcons[link.icon] || socialIcons.instagram}
              </span>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.2 }}
          className="flex flex-wrap items-center gap-4"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-moonframe-text-secondary">
            Share this release
          </span>
          <button
            onClick={() => handleShare('twitter')}
            className="group inline-flex items-center gap-2 px-5 py-3 bg-moonframe-background-secondary border border-moonframe-border hover:border-moonframe-accent hover:bg-moonframe-background transition-all duration-300"
            aria-label="Share on Twitter"
          >
            <Share2 size={16} className="text-moonframe-text-secondary group-hover:text-moonframe-accent transition-colors" />
            <span className="font-sans text-sm uppercase tracking-wider text-moonframe-text">Twitter</span>
          </button>
          <button
            onClick={async () => {
              if (navigator.share) {
                try {
                  await navigator.share({ title: release.title, text: shareText, url: shareUrl });
                } catch {}
              }
            }}
            className="group inline-flex items-center gap-2 px-5 py-3 bg-moonframe-background-secondary border border-moonframe-border hover:border-moonframe-accent hover:bg-moonframe-background transition-all duration-300"
            aria-label="Share via system share sheet"
          >
            <Share2 size={16} className="text-moonframe-text-secondary group-hover:text-moonframe-accent transition-colors" />
            <span className="font-sans text-sm uppercase tracking-wider text-moonframe-text">Share</span>
          </button>
          <a
            href={shareUrl}
            className="group inline-flex items-center gap-2 px-5 py-3 bg-moonframe-background-secondary border border-moonframe-border hover:border-moonframe-accent hover:bg-moonframe-background transition-all duration-300"
            aria-label="Copy link"
          >
            <ExternalLink size={16} className="text-moonframe-text-secondary group-hover:text-moonframe-accent transition-colors" />
            <span className="font-sans text-sm uppercase tracking-wider text-moonframe-text">Copy Link</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
