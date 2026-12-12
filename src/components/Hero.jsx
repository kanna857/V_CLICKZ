import { motion } from 'framer-motion';
import { Aperture } from 'lucide-react';
import './Hero.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const posterVariants = {
  hidden: { opacity: 0, scale: 0.97, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function Hero() {
  return (
    <motion.section
      id="home"
      className="hero-section"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="hero-ambient-glow" aria-hidden="true" />
      <div className="hero-grid-overlay" aria-hidden="true" />

      <motion.header className="hero-nav" variants={itemVariants}>
        <div className="hero-nav-brand">
          <Aperture size={18} strokeWidth={1.7} />
          <span>V_CLICKZ</span>
        </div>
      </motion.header>

      <div className="hero-stage">
        <motion.div className="hero-poster-frame" variants={posterVariants}>
          <span className="vf-corner vf-tl" aria-hidden="true" />
          <span className="vf-corner vf-tr" aria-hidden="true" />
          <span className="vf-corner vf-bl" aria-hidden="true" />
          <span className="vf-corner vf-br" aria-hidden="true" />

          <img
            src={`${import.meta.env.BASE_URL}images/photographer/hero-poster.jpg`}
            alt="V_Clickz Photography Portfolio — Capture The Moment"
            className="hero-poster-img"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Hero;
