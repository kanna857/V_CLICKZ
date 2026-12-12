import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MapPin, Phone } from 'lucide-react';
import IntroVideo from './components/IntroVideo';
import Hero from './components/Hero';
import PhotographerProfile from './components/PhotographerProfile';
import NFCContactCard from './components/NFCContactCard';

const VCF_PATH = `${import.meta.env.BASE_URL}contact.vcf`;
const VCF_FILENAME = 'contact.vcf';

function isAppleMobileDevice() {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

function openOrDownloadContactVcf() {
  if (isAppleMobileDevice()) {
    window.location.assign(VCF_PATH);
    return;
  }

  const link = document.createElement('a');
  link.href = VCF_PATH;
  link.download = VCF_FILENAME;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function App() {
  const [introCompleted, setIntroCompleted] = useState(false);
  const [contactState, setContactState] = useState('idle');
  const [showContactToast, setShowContactToast] = useState(false);
  const hasAttemptedAutoVcfRef = useRef(false);

  useEffect(() => {
    document.title = 'V_CLICKZ Photography | Capture The Moment';
  }, []);

  useEffect(() => {
    if (hasAttemptedAutoVcfRef.current) return undefined;

    const timer = window.setTimeout(() => {
      if (hasAttemptedAutoVcfRef.current) return;
      hasAttemptedAutoVcfRef.current = true;

      try {
        openOrDownloadContactVcf();
        setContactState('ready');
        setShowContactToast(true);
      } catch {
        // Fallback SAVE CONTACT button remains available if browser blocks auto download
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroCompleted(true);
  }, []);

  const handleSaveContact = useCallback(() => {
    openOrDownloadContactVcf();
    setContactState('ready');
    setShowContactToast(true);
  }, []);

  const handleConfirmSaved = useCallback(() => {
    setContactState('confirmed');
  }, []);

  const handleDismissToast = useCallback(() => {
    setShowContactToast(false);
  }, []);

  const scrollToTop = () => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">
        {!introCompleted ? (
          <IntroVideo
            key="intro-video"
            src={`${import.meta.env.BASE_URL}videos/intro.mp4`}
            onComplete={handleIntroComplete}
          />
        ) : (
          <motion.main
            key="studio-homepage"
            className="homepage-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Hero />

            <PhotographerProfile />

            <NFCContactCard
              contactState={contactState}
              showToast={showContactToast}
              onSaveContact={handleSaveContact}
              onConfirmSaved={handleConfirmSaved}
              onDismissToast={handleDismissToast}
            />

            <section id="contact" className="studio-band studio-band-contact">
              <div className="studio-container contact-panel">
                <div>
                  <span className="studio-eyebrow">LET&apos;S CONNECT</span>
                  <h2 className="studio-heading">V_CLICKZ Photography</h2>
                  <p className="contact-tagline">CAPTURE THE MOMENT</p>
                </div>

                <div className="contact-details">
                  <div className="contact-item">
                    <MapPin size={18} strokeWidth={1.7} />
                    <span>Hyderabad</span>
                  </div>
                  <a href="tel:+919676988857" className="contact-item contact-link">
                    <Phone size={18} strokeWidth={1.7} />
                    <span>9676988857</span>
                  </a>
                </div>

                <button
                  type="button"
                  className="back-top-btn"
                  onClick={scrollToTop}
                >
                  <ArrowUp size={15} strokeWidth={1.8} />
                  <span>Back to Top</span>
                </button>
              </div>
            </section>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
