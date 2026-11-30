import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FiDownload, FiLinkedin, FiMail } from 'react-icons/fi';
import { profileData } from '../../../data/profile';
import { directEmail } from '../../../data/contact';
import { RESUME_URL, RESUME_FILENAME, RESUME_AVAILABLE } from '../../../data/resume';

const RecruiterContactCta = ({ t, getFadeMotion }) => (
  <motion.section
    {...getFadeMotion(0.25)}
    className="p-6 sm:p-8 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-center space-y-4"
  >
    <div className="max-w-xl mx-auto space-y-2">
      <h2 className="font-grotesk font-black text-xl sm:text-2xl text-[var(--text-primary)] uppercase tracking-tight">
        {t('recruiter.contactTitle')}
      </h2>
      <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        {t('recruiter.contactSubtitle')}
      </p>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
      <a
        href={`mailto:${directEmail}`}
        data-cursor-label="Mail"
        className="cursor-target inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-grotesk font-bold text-xs tracking-wider uppercase transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <FiMail size={15} aria-hidden="true" />
        <span>{t('recruiter.reachViaEmail')}</span>
      </a>

      {RESUME_AVAILABLE && (
        <a
          href={RESUME_URL}
          download={RESUME_FILENAME}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="CV"
          aria-label={`${t('recruiter.downloadCvAria')} (${t('nav.opensNewTab') || 'opens in a new tab'})`}
          className="cursor-target inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[var(--surface-muted)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-primary)] hover:text-[var(--accent)] font-grotesk font-bold text-xs tracking-wider uppercase transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <FiDownload size={15} aria-hidden="true" />
          <span>{t('recruiter.downloadCv')}</span>
          <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
        </a>
      )}

      <a
        href={profileData.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-label="LinkedIn"
        className="cursor-target inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--surface-muted)] hover:bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
      >
        <FiLinkedin size={15} aria-hidden="true" />
        <span>LinkedIn</span>
        <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
      </a>
    </div>
  </motion.section>
);

RecruiterContactCta.propTypes = {
  t: PropTypes.func.isRequired,
  getFadeMotion: PropTypes.func.isRequired,
};

export default RecruiterContactCta;
