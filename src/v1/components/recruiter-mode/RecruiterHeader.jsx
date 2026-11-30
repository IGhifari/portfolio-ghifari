import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiDownload,
  FiMail,
  FiCopy,
  FiCheck,
  FiGithub,
  FiLinkedin,
  FiMapPin,
  FiBriefcase,
  FiExternalLink,
} from 'react-icons/fi';
import { RouterLink } from '../../../context/RouterContext';
import { profileData } from '../../../data/profile';
import { directEmail } from '../../../data/contact';
import { RESUME_URL, RESUME_FILENAME, RESUME_AVAILABLE } from '../../../data/resume';

const RecruiterHeader = ({ copiedEmail, onCopyEmail, t, getFadeMotion }) => (
  <>
    {/* ==================================================
        1. TOP BAR: BREADCRUMB & STATUS BADGE
        ================================================== */}
    <motion.div {...getFadeMotion(0)} className="flex items-center justify-between">
      <RouterLink
        to="/"
        data-cursor-label="Back"
        className="cursor-target inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded py-1 px-1.5 -ml-1.5"
        aria-label={t('recruiter.backToPortfolio')}
      >
        <FiArrowLeft size={14} aria-hidden="true" />
        <span>{t('recruiter.backToPortfolio')}</span>
      </RouterLink>

      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 v1-animate-pulse" aria-hidden="true" />
        <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-emerald-400">
          {t('recruiter.status')}
        </span>
      </div>
    </motion.div>

    {/* ==================================================
        2. EXECUTIVE SUMMARY & PROFILE HEADER
        ================================================== */}
    <motion.header
      {...getFadeMotion(0.05)}
      className="p-6 sm:p-8 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] shadow-sm space-y-6"
    >
      {/* Header Row: Identity & Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-4 sm:gap-5">
          <img
            src={profileData.avatarImage}
            alt={profileData.fullName}
            width={72}
            height={72}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[var(--border)] object-cover shrink-0 shadow-md"
            loading="eager"
          />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border-subtle)]">
                {t('recruiter.subBadge')}
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                {profileData.lanyardCard.cardId}
              </span>
            </div>
            <h1 className="font-grotesk font-black text-2xl sm:text-3xl md:text-4xl text-[var(--text-primary)] tracking-tight">
              {profileData.fullName}
            </h1>
            <p className="font-mono text-xs sm:text-sm text-[var(--accent)] uppercase font-semibold tracking-wider">
              {t('recruiter.role')}
            </p>
          </div>
        </div>

        {/* Location & Relocation / Availability */}
        <div className="font-mono text-xs text-[var(--text-secondary)] space-y-1.5 self-start sm:self-auto sm:text-right shrink-0">
          <div className="flex items-center sm:justify-end gap-1.5">
            <FiMapPin size={13} className="text-[var(--accent)]" aria-hidden="true" />
            <span>{t('recruiter.locationValue')}</span>
          </div>
          <div className="flex items-center sm:justify-end gap-1.5 text-[var(--text-muted)] text-[11px]">
            <FiBriefcase size={12} aria-hidden="true" />
            <span>Full-time / Contract / Internship</span>
          </div>
        </div>
      </div>

      {/* Quick Action Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        {RESUME_AVAILABLE && (
          <a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="CV"
            aria-label={`${t('recruiter.downloadCvAria')} (${t('nav.opensNewTab') || 'opens in a new tab'})`}
            className="cursor-target inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-grotesk font-bold text-xs tracking-wider uppercase transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <FiDownload size={14} aria-hidden="true" />
            <span>{t('recruiter.downloadCv')}</span>
            <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
          </a>
        )}

        <a
          href={`mailto:${directEmail}`}
          data-cursor-label="Mail"
          className="cursor-target inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-primary)] hover:text-[var(--accent)] font-grotesk font-bold text-xs tracking-wider uppercase transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <FiMail size={14} aria-hidden="true" />
          <span>{t('recruiter.emailDirect')}</span>
        </a>

        <button
          type="button"
          onClick={onCopyEmail}
          data-cursor-label="Copy"
          className="cursor-target inline-flex items-center gap-1.5 px-3 py-2.5 rounded-md bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          title={directEmail}
        >
          {copiedEmail ? (
            <>
              <FiCheck size={13} className="text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400">{t('recruiter.copiedEmail')}</span>
            </>
          ) : (
            <>
              <FiCopy size={13} aria-hidden="true" />
              <span>{t('recruiter.copyEmail')}</span>
            </>
          )}
        </button>

        <a
          href={profileData.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="GitHub"
          className="cursor-target inline-flex items-center gap-1.5 px-3 py-2.5 rounded-md bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-secondary)] hover:text-[var(--accent)] font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <FiGithub size={13} aria-hidden="true" />
          <span>GitHub</span>
          <FiExternalLink size={11} aria-hidden="true" />
          <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
        </a>

        <a
          href={profileData.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="LinkedIn"
          className="cursor-target inline-flex items-center gap-1.5 px-3 py-2.5 rounded-md bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-secondary)] hover:text-[var(--accent)] font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <FiLinkedin size={13} aria-hidden="true" />
          <span>LinkedIn</span>
          <FiExternalLink size={11} aria-hidden="true" />
          <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
        </a>
      </div>

      {/* Profile Narrative & Core Value Statement */}
      <div className="space-y-4 pt-2">
        <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {t('recruiter.profileSummaryText')}
        </p>

        {/* 3 Core Strengths Pillar Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
          {(t('recruiter.strengths') || []).map((s, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-lg bg-[var(--surface-alt)]/80 border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                <h2 className="font-grotesk font-bold text-xs uppercase tracking-wide text-[var(--text-primary)]">
                  {s.title}
                </h2>
              </div>
              <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed font-sans">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.header>
  </>
);

RecruiterHeader.propTypes = {
  copiedEmail: PropTypes.bool.isRequired,
  onCopyEmail: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
  getFadeMotion: PropTypes.func.isRequired,
};

export default RecruiterHeader;
