import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Fullscreen, Maximize } from 'lucide-react';
import { getYouTubeEmbedUrl, getYouTubeThumbnail, isValidYouTubeUrl } from '@/utils/media';
import { useReducedMotion } from '@/hooks/useScrollProgress';

interface MediaPlayerProps {
  mediaUrl: string;
  title: string;
  poster?: string;
  type?: 'music' | 'film';
  className?: string;
}

export function MediaPlayer({ mediaUrl, title, poster, type = 'music', className = '' }: MediaPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const embedUrl = getYouTubeEmbedUrl(mediaUrl);
  const thumbnailUrl = poster || getYouTubeThumbnail(mediaUrl, 'maxres');
  const isValid = isValidYouTubeUrl(mediaUrl);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const togglePlay = () => {
    if (!embedUrl || hasError) return;
    if (!isPlaying) {
      iframeRef.current?.contentWindow?.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
    } else {
      iframeRef.current?.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!embedUrl) return;
    if (isMuted) {
      iframeRef.current?.contentWindow?.postMessage('{"event":"command","func":"unMute","args":""}', '*');
    } else {
      iframeRef.current?.contentWindow?.postMessage('{"event":"command","func":"mute","args":""}', '*');
    }
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handleIframeLoad = () => {
    if (isMuted) {
      iframeRef.current?.contentWindow?.postMessage('{"event":"command","func":"mute","args":""}', '*');
    }
  };

  const handleIframeError = () => {
    setHasError(true);
  };

  if (!isValid || !embedUrl) {
    return (
      <div
        className={`relative aspect-video bg-moonframe-background-secondary rounded-none overflow-hidden ${className}`}
        aria-label={`${type === 'music' ? 'Music' : 'Film'} player - invalid media URL`}
      >
        {thumbnailUrl && (
          <img
            src={thumbnailUrl}
            alt={title}
            className="w-full h-full object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-moonframe-background/50">
          <div className="text-center p-8">
            <p className="font-sans text-sm uppercase tracking-widest text-moonframe-text-secondary mb-4">
              Media Unavailable
            </p>
            <p className="font-serif text-lg text-moonframe-text">
              Unable to load {type === 'music' ? 'music video' : 'trailer'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative aspect-video bg-moonframe-background-secondary overflow-hidden ${className}`}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
      role="region"
      aria-label={`${type === 'music' ? 'Music video' : 'Film trailer'} player`}
    >
      {!isPlaying && !hasError && thumbnailUrl && (
        <motion.img
          src={thumbnailUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          initial={false}
          animate={{ opacity: isPlaying ? 0 : 1 }}
          style={{ willChange: 'opacity' }}
        />
      )}

      <motion.div
        initial={false}
        animate={{ opacity: isPlaying || hasError ? 1 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
        className="absolute inset-0"
      >
        <iframe
          ref={iframeRef}
          src={`${embedUrl}&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full border-0"
          onLoad={handleIframeLoad}
          onError={handleIframeError}
        />
      </motion.div>

      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-moonframe-background/90">
          <div className="text-center p-8">
            <p className="font-sans text-sm uppercase tracking-widest text-moonframe-text-secondary mb-4">
              Playback Error
            </p>
            <p className="font-serif text-lg text-moonframe-text">
              Unable to load the {type === 'music' ? 'music video' : 'trailer'}
            </p>
          </div>
        </div>
      )}

      <motion.div
        initial={false}
        animate={{ opacity: showControls && !isPlaying ? 1 : 0, y: showControls && !isPlaying ? 0 : 20 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <button
          onClick={togglePlay}
          className="pointer-events-auto p-6 bg-moonframe-background/80 backdrop-blur-sm border border-moonframe-border hover:border-moonframe-accent hover:bg-moonframe-background/90 rounded-full transition-all duration-300"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <Pause size={32} className="text-moonframe-text ml-1" />
          ) : (
            <Play size={32} className="text-moonframe-text ml-2" />
          )}
        </button>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: showControls && isPlaying ? 1 : 0, y: showControls && isPlaying ? 0 : 20 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
        className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none bg-gradient-to-t from-moonframe-background/90 to-transparent"
      >
        <div className="flex items-center justify-between gap-4 pointer-events-auto max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={togglePlay}
              className="p-2 text-moonframe-text hover:text-moonframe-accent transition-colors"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button
              onClick={toggleMute}
              className="p-2 text-moonframe-text hover:text-moonframe-accent transition-colors"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <span className="font-sans text-xs uppercase tracking-wider text-moonframe-text-secondary">
              {type === 'music' ? 'Music Video' : 'Trailer'}
            </span>
          </div>
          <button
            onClick={handleFullscreen}
            className="p-2 text-moonframe-text hover:text-moonframe-accent transition-colors"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <Maximize size={20} /> : <Fullscreen size={20} />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
