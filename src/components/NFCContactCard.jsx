import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Aperture,
  Check,
  ChevronDown,
  Download,
  Images,
  Nfc,
  Phone,
  ShieldCheck,
  Smartphone,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import './NFCContactCard.css';

const VCF_PATH = `${import.meta.env.BASE_URL}contact.vcf`;
const VCF_FILENAME = 'contact.vcf';

const NFC_SETUP_STEPS = [
  'Use an NFC-compatible NTAG213 or NTAG215 card.',
  'Open NFC Tools on your Android or iPhone.',
  'Select Write and add a URL record with your deployed HTTPS website URL.',
  'Write the URL record to the NFC card.',
  'Tap with Android and iPhone: the site opens, attempts contact.vcf automatically, and keeps SAVE CONTACT as fallback.',
];

function NFCContactCard({
  contactState = 'idle',
  showToast = false,
  onSaveContact,
  onConfirmSaved,
  onDismissToast,
}) {
  const [guideOpen, setGuideOpen] = useState(false);

  const handleViewPortfolio = (event) => {
    event.preventDefault();
    const portfolioTarget =
      document.getElementById('home') || document.getElementById('photographer');
    portfolioTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section
        id="nfc-contact"
        className="nfc-section"
        aria-labelledby="nfc-card-heading"
      >
        <div className="nfc-ambient-glow" aria-hidden="true" />

        <div className="nfc-container">
          <motion.header
            className="nfc-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="nfc-eyebrow-row">
              <span className="nfc-rule" aria-hidden="true" />
              <span className="nfc-eyebrow">NFC DIGITAL CONTACT</span>
              <span className="nfc-rule" aria-hidden="true" />
            </div>
            <h2 id="nfc-card-heading" className="nfc-title">
              Save Contact
            </h2>
            <p className="nfc-subtitle">
              Import the contact into your phone&apos;s Contacts app and confirm
              Save.
            </p>
          </motion.header>

          <motion.article
            className="nfc-card"
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="nfc-corner nfc-corner-tl" aria-hidden="true" />
            <span className="nfc-corner nfc-corner-tr" aria-hidden="true" />
            <span className="nfc-corner nfc-corner-bl" aria-hidden="true" />
            <span className="nfc-corner nfc-corner-br" aria-hidden="true" />

            <div className="nfc-card-top">
              <div className="nfc-card-brand">
                <span className="nfc-brand-icon" aria-hidden="true">
                  <Aperture size={20} strokeWidth={1.6} />
                </span>
                <div>
                  <span className="nfc-brand-name">V_CLICKZ</span>
                  <span className="nfc-brand-sub">DIGITAL CONTACT CARD</span>
                </div>
              </div>

              <span className="nfc-chip-badge" aria-label="NFC Enabled">
                <Nfc size={17} strokeWidth={1.7} />
                <span>NFC ENABLED</span>
              </span>
            </div>

            <div className="nfc-card-body">
              <div className="nfc-details-grid">
                <div className="nfc-detail-item">
                  <span className="nfc-detail-icon" aria-hidden="true">
                    <User size={16} strokeWidth={1.7} />
                  </span>
                  <div>
                    <span className="nfc-detail-label">Name</span>
                    <span className="nfc-detail-value">Varun Goud</span>
                  </div>
                </div>

                <a
                  href="tel:+919676988857"
                  className="nfc-detail-item nfc-detail-link"
                >
                  <span className="nfc-detail-icon" aria-hidden="true">
                    <Phone size={16} strokeWidth={1.7} />
                  </span>
                  <div>
                    <span className="nfc-detail-label">Phone</span>
                    <span className="nfc-detail-value">+91 9676988857</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="nfc-primary-action">
              <button
                type="button"
                className="nfc-save-btn"
                onClick={onSaveContact}
              >
                <UserPlus size={18} strokeWidth={2} />
                <span>SAVE CONTACT</span>
              </button>

              <a
                href={VCF_PATH}
                download={VCF_FILENAME}
                className="nfc-direct-link"
              >
                <Download size={14} strokeWidth={1.8} />
                <span>contact.vcf</span>
              </a>
            </div>

            <div className="nfc-quick-actions nfc-quick-actions-two" aria-label="Quick actions">
              <a href="tel:+919676988857" className="nfc-action-btn">
                <Phone size={15} strokeWidth={1.8} />
                <span>Call Now</span>
              </a>

              <a
                href="#home"
                className="nfc-action-btn"
                onClick={handleViewPortfolio}
              >
                <Images size={15} strokeWidth={1.8} />
                <span>View Portfolio</span>
              </a>
            </div>

            <AnimatePresence mode="wait">
              {contactState === 'ready' && (
                <motion.div
                  key="nfc-ready"
                  className="nfc-instruction-banner"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="nfc-instruction-text">
                    <Smartphone size={16} strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      Your contact is ready. Confirm Save in your Contacts app.
                    </span>
                  </div>
                  <button
                    type="button"
                    className="nfc-confirm-btn"
                    onClick={onConfirmSaved}
                  >
                    <Check size={14} strokeWidth={2} />
                    <span>I&apos;ve Saved It</span>
                  </button>
                </motion.div>
              )}

              {contactState === 'confirmed' && (
                <motion.div
                  key="nfc-confirmed"
                  className="nfc-instruction-banner is-confirmed"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="nfc-instruction-text">
                    <Check size={16} strokeWidth={2} aria-hidden="true" />
                    <span>
                      Confirmed. Varun Goud was saved in your Contacts app.
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>

          <div className="nfc-admin-guide">
            <button
              type="button"
              className="nfc-guide-toggle"
              aria-expanded={guideOpen}
              aria-controls="nfc-programming-guide"
              onClick={() => setGuideOpen((prev) => !prev)}
            >
              <span className="nfc-guide-toggle-left">
                <ShieldCheck size={16} strokeWidth={1.8} />
                <span>Admin: NFC Card Programming Guide</span>
              </span>
              <ChevronDown
                size={16}
                className={guideOpen ? 'nfc-chevron is-open' : 'nfc-chevron'}
              />
            </button>

            <AnimatePresence initial={false}>
              {guideOpen && (
                <motion.div
                  id="nfc-programming-guide"
                  className="nfc-guide-panel"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="nfc-guide-inner">
                    <ol className="nfc-guide-steps">
                      {NFC_SETUP_STEPS.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="nfc-guide-note">
                      Security note: Android and iPhone require visitor
                      confirmation before saving a contact. If a browser blocks
                      the automatic contact.vcf download on load, the visitor
                      can tap SAVE CONTACT anytime.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <div className="floating-save-dock">
        <AnimatePresence>
          {showToast && contactState === 'ready' && (
            <motion.div
              className="floating-save-toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <span>
                Your contact is ready. Confirm Save in your Contacts app.
              </span>
              <button
                type="button"
                className="floating-toast-close"
                aria-label="Dismiss contact instruction"
                onClick={onDismissToast}
              >
                <X size={14} strokeWidth={2} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          className="floating-save-btn"
          onClick={onSaveContact}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <UserPlus size={17} strokeWidth={2} />
          <span>SAVE CONTACT</span>
        </motion.button>
      </div>
    </>
  );
}

export default NFCContactCard;
