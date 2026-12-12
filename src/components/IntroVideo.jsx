import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Aperture,
  Play,
  SkipForward,
  Volume2,
} from 'lucide-react';
import './IntroVideo.css';

function IntroVideo({ src = `${import.meta.env.BASE_URL}videos/intro.mp4`, onComplete }) {
  const videoRef = useRef(null);
  const hasAttemptedPlayRef = useRef(false);
  const isMountedRef = useRef(false);
  const completedRef = useRef(false);

  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;

    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    isMountedRef.current = true;
    const video = videoRef.current;

    if (!video || hasAttemptedPlayRef.current) {
      return () => {
        isMountedRef.current = false;
      };
    }

    hasAttemptedPlayRef.current = true;

    const attemptAutoplay = async () => {
      try {
        video.muted = false;
        video.volume = 1;
        await video.play();
        if (!isMountedRef.current) return;
        setIsMuted(false);
        setAutoplayBlocked(false);
        setIsLoading(false);
      } catch (err) {
        if (!isMountedRef.current) return;

        if (video.error || err?.name === 'NotSupportedError') {
          setHasError(true);
          setIsLoading(false);
          return;
        }

        try {
          video.muted = true;
          setIsMuted(true);
          await video.play();
          if (!isMountedRef.current) return;
          setAutoplayBlocked(false);
          setIsLoading(false);
        } catch (mutedErr) {
          if (!isMountedRef.current) return;

          if (video.error || mutedErr?.name === 'NotSupportedError') {
            setHasError(true);
            setIsLoading(false);
            return;
          }

          setAutoplayBlocked(true);
          setIsLoading(false);
        }
      }
    };

    attemptAutoplay();

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        finishIntro();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finishIntro]);

  const handleEnableSound = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      video.muted = false;
      video.volume = 1;
      if (video.paused) {
        await video.play();
      }
      setIsMuted(false);
    } catch {
      video.muted = true;
      setIsMuted(true);
    }
  };

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    setIsLoading(true);
    try {
      video.muted = false;
      video.volume = 1;
      await video.play();
      setIsMuted(false);
      setAutoplayBlocked(false);
      setIsLoading(false);
    } catch {
      try {
        video.muted = true;
        setIsMuted(true);
        await video.play();
        setAutoplayBlocked(false);
        setIsLoading(false);
      } catch {
        setIsLoading(false);
        setHasError(true);
      }
    }
  };

  const handleCanPlay = () => {
    setIsLoading(false);
  };

  const handlePlaying = () => {
    setIsLoading(false);
    setAutoplayBlocked(false);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    setProgress(Math.min(100, (video.currentTime / video.duration) * 100));
  };

  const handleVideoError = () => {
    setHasError(true);
    setIsLoading(false);
    setAutoplayBlocked(false);
  };

  return (
    <motion.section
      className="intro-overlay"
      aria-label="V_CLICKZ Photography Studio Introduction"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {!hasError && (
        <video
          ref={videoRef}
          className="intro-video"
          src={src}
          playsInline
          preload="auto"
          onCanPlay={handleCanPlay}
          onPlaying={handlePlaying}
          onTimeUpdate={handleTimeUpdate}
          onEnded={finishIntro}
          onError={handleVideoError}
        />
      )}

      <div className="intro-vignette" aria-hidden="true" />

      <header className="intro-header">
        <motion.div
          className="intro-brand"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <span className="intro-brand-icon" aria-hidden="true">
            <Aperture size={18} strokeWidth={1.6} />
          </span>
          <div className="intro-brand-text">
            <span className="intro-brand-name">V_CLICKZ</span>
            <span className="intro-brand-sub">PHOTOGRAPHY</span>
          </div>
        </motion.div>

        <motion.button
          type="button"
          className="intro-skip-btn"
          onClick={finishIntro}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>Skip Intro</span>
          <SkipForward size={15} strokeWidth={1.8} />
        </motion.button>
      </header>

      {isLoading && !hasError && !autoplayBlocked && (
        <motion.div
          className="intro-center-state"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="intro-loader-ring" aria-hidden="true">
            <Aperture className="intro-loader-aperture" size={28} strokeWidth={1.4} />
          </div>
          <p className="intro-status-label">PREPARING STUDIO REEL</p>
        </motion.div>
      )}

      {autoplayBlocked && !hasError && (
        <motion.div
          className="intro-center-state intro-fallback-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <span className="intro-fallback-eyebrow">V_CLICKZ STUDIO</span>
          <h1 className="intro-fallback-title">Experience the Film</h1>
          <p className="intro-fallback-copy">
            Your browser paused automatic playback. Start the studio intro or continue directly to the portfolio.
          </p>
          <div className="intro-fallback-actions">
            <button
              type="button"
              className="intro-primary-btn"
              onClick={handleManualPlay}
            >
              <Play size={16} fill="currentColor" />
              <span>Play Intro</span>
            </button>
            <button
              type="button"
              className="intro-secondary-btn"
              onClick={finishIntro}
            >
              <span>Enter Studio</span>
            </button>
          </div>
        </motion.div>
      )}

      {hasError && (
        <motion.div
          className="intro-center-state intro-fallback-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="intro-error-icon" aria-hidden="true">
            <AlertCircle size={26} strokeWidth={1.6} />
          </div>
          <span className="intro-fallback-eyebrow">V_CLICKZ PHOTOGRAPHY</span>
          <h1 className="intro-fallback-title">Intro Reel Unavailable</h1>
          <p className="intro-fallback-copy">
            The introduction video could not be loaded right now. Continue to explore V_CLICKZ Photography.
          </p>
          <div className="intro-fallback-actions">
            <button
              type="button"
              className="intro-primary-btn"
              onClick={finishIntro}
            >
              <span>Enter Studio</span>
              <SkipForward size={15} />
            </button>
          </div>
        </motion.div>
      )}

      <footer className="intro-footer">
        <div className="intro-footer-controls">
          {isMuted && !autoplayBlocked && !hasError ? (
            <motion.button
              type="button"
              className="intro-sound-btn"
              onClick={handleEnableSound}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="intro-sound-pulse" aria-hidden="true" />
              <Volume2 size={16} strokeWidth={1.8} />
              <span>Enable Sound</span>
            </motion.button>
          ) : (
            <span className="intro-tagline-caption">CAPTURE THE MOMENT</span>
          )}
        </div>

        {!hasError && (
          <div className="intro-progress-track" aria-hidden="true">
            <div
              className="intro-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </footer>
    </motion.section>
  );
}

export default IntroVideo;
