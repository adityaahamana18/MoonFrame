import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Youtube, Mail, ArrowUp, Linkedin, Github } from 'lucide-react';

interface FooterProps {
  className?: string;
}

export function Footer({ className = '' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    studio: [
      { label: 'About', href: '/about' },
      { label: 'Releases', href: '/releases' },
      { label: 'Music', href: '/music' },
      { label: 'Films', href: '/film' },
    ],
    connect: [
      { label: 'Contact', href: 'mailto:hello@moonframe.studio' },
      { label: 'Instagram', href: 'https://instagram.com', external: true },
      { label: 'Twitter', href: 'https://twitter.com', external: true },
      { label: 'YouTube', href: 'https://youtube.com', external: true },
    ],
    legal: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Cookies', href: '/cookies' },
    ],
  };

  const socialIcons = {
    instagram: { icon: <Instagram size={20} />, url: 'https://instagram.com' },
    twitter: { icon: <Twitter size={20} />, url: 'https://twitter.com' },
    youtube: { icon: <Youtube size={20} />, url: 'https://youtube.com' },
    linkedin: { icon: <Linkedin size={20} />, url: 'https://linkedin.com/in/adityaahamana' },
    github: { icon: <Github size={20} />, url: 'https://github.com/adityaahamana18' },
  };

  return (
    <footer className={`bg-moonframe-background border-t border-moonframe-border ${className}`} role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-2"
          >
            <Link to="/" className="font-serif text-3xl md:text-4xl font-light tracking-widest text-moonframe-text mb-6 block">
              MOONFRAME
            </Link>
            <p className="font-sans text-base text-moonframe-text-secondary leading-relaxed max-w-xs mb-8">
              An independent creative studio crafting immersive music and film experiences.
              Every release deserves its own universe.
            </p>
            <div className="flex items-center gap-4">
              {Object.entries(socialIcons).map(([platform, { icon, url }]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-2 text-moonframe-text-secondary hover:text-moonframe-accent transition-colors duration-300"
                  aria-label={`${platform} - Opens in new tab`}
                >
                  {icon}
                </a>
              ))}
              <a
                href="mailto:hello@moonframe.studio"
                className="group p-2 text-moonframe-text-secondary hover:text-moonframe-accent transition-colors duration-300"
                aria-label="Email us"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            aria-label="Studio navigation"
          >
            <h3 className="font-sans text-xs uppercase tracking-widest text-moonframe-accent mb-4">Studio</h3>
            <ul className="space-y-3 font-sans text-sm">
              {footerLinks.studio.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-moonframe-text-secondary hover:text-moonframe-text transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            aria-label="Connect navigation"
          >
            <h3 className="font-sans text-xs uppercase tracking-widest text-moonframe-accent mb-4">Connect</h3>
            <ul className="space-y-3 font-sans text-sm">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-moonframe-text-secondary hover:text-moonframe-text transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            aria-label="Legal navigation"
          >
            <h3 className="font-sans text-xs uppercase tracking-widest text-moonframe-accent mb-4">Legal</h3>
            <ul className="space-y-3 font-sans text-sm">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-moonframe-text-secondary hover:text-moonframe-text transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="pt-12 border-t border-moonframe-border flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="font-sans text-xs uppercase tracking-widest text-moonframe-text-secondary">
            © {currentYear} MOONFRAME. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p className="font-sans text-xs uppercase tracking-widest text-moonframe-text-secondary">
              Crafted with intention
            </p>
            <a
              href="#top"
              className="group p-2 bg-moonframe-background-secondary border border-moonframe-border hover:border-moonframe-accent hover:bg-moonframe-background transition-all duration-300 rounded-full"
              aria-label="Back to top"
            >
              <ArrowUp size={16} className="text-moonframe-text-secondary group-hover:text-moonframe-accent transition-colors" />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
