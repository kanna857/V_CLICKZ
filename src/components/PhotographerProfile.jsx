import { motion } from 'framer-motion';
import {
  Aperture,
  Briefcase,
  Camera,
  Film,
  Heart,
  MapPin,
} from 'lucide-react';
import './PhotographerProfile.css';

const SPECIALTIES = [
  { name: 'Wedding Photography', icon: Heart },
  { name: 'Cinematic Videography', icon: Film },
  { name: 'Corporate Photography', icon: Briefcase },
  { name: 'Event Coverage', icon: Camera },
];

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const portraitVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

function PhotographerProfile() {
  return (
    <section
      id="photographer"
      className="profile-section"
      aria-labelledby="photographer-heading"
    >
      <div className="profile-ambient-glow" aria-hidden="true" />

      <div className="profile-container">
        <motion.div
          className="profile-content"
          variants={textContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="profile-eyebrow-row" variants={textItemVariants}>
            <span className="profile-gold-rule" aria-hidden="true" />
            <span className="profile-eyebrow">MEET THE PHOTOGRAPHER</span>
          </motion.div>

          <motion.h2
            id="photographer-heading"
            className="profile-title"
            variants={textItemVariants}
          >
            The Artist Behind The Lens.
          </motion.h2>

          <motion.div className="profile-brand-strip" variants={textItemVariants}>
            <span className="profile-brand-item">
              <Aperture size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>V_CLICKZ Photography</span>
            </span>
            <span className="profile-brand-dot" aria-hidden="true" />
            <span className="profile-brand-tagline">Capture the Moment</span>
            <span className="profile-brand-dot" aria-hidden="true" />
            <span className="profile-brand-item">
              <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>Hyderabad</span>
            </span>
          </motion.div>

          <motion.div
            className="profile-divider"
            variants={textItemVariants}
            aria-hidden="true"
          />

          <motion.blockquote className="profile-quote" variants={textItemVariants}>
            &ldquo;I don&apos;t just take pictures or shoot videos. I capture
            emotions, tell stories and create visuals that speak. Through my
            lens, ordinary moments become timeless memories.&rdquo;
          </motion.blockquote>

          <motion.p className="profile-bio" variants={textItemVariants}>
            Based in Hyderabad, V_CLICKZ Photography blends cinematic
            composition, expressive lighting, and authentic human storytelling
            across every frame—delivering photography and film crafted to
            endure.
          </motion.p>

          <motion.div
            className="profile-services-block"
            variants={textItemVariants}
          >
            <span className="profile-services-label">CRAFT &amp; SPECIALTIES</span>
            <ul className="profile-services-grid">
              {SPECIALTIES.map(({ name, icon: Icon }) => (
                <li key={name} className="profile-service-chip">
                  <span className="profile-service-icon" aria-hidden="true">
                    <Icon size={15} strokeWidth={1.7} />
                  </span>
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          className="profile-visual"
          variants={portraitVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="profile-frame">
            <span className="profile-corner profile-corner-tl" aria-hidden="true" />
            <span className="profile-corner profile-corner-tr" aria-hidden="true" />
            <span className="profile-corner profile-corner-bl" aria-hidden="true" />
            <span className="profile-corner profile-corner-br" aria-hidden="true" />

            <div className="profile-image-wrap">
              <img
                src={`${import.meta.env.BASE_URL}images/photographer/portrait.jpg`}
                alt="Varun Goud — Photographer at V_CLICKZ Photography"
                className="profile-portrait-img"
                loading="lazy"
              />
              <div className="profile-image-overlay" aria-hidden="true" />
            </div>

            <div className="profile-caption-bar">
              <div>
                <p className="profile-caption-brand">V_CLICKZ Photography</p>
                <p className="profile-caption-sub">Capture the Moment</p>
              </div>
              <span className="profile-caption-location">
                <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>Hyderabad</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PhotographerProfile;
