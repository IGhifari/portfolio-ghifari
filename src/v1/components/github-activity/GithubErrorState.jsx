import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FiAlertCircle, FiExternalLink, FiRefreshCw } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { GITHUB_PROFILE_URL } from '../../../services/githubService';

const GithubErrorState = ({ error, refreshing, onRetry, getFadeMotion, t }) => (
  <motion.div
    {...getFadeMotion(0.1)}
    className="bg-[var(--surface-muted)] border border-[var(--border)] rounded-lg p-6 sm:p-8 space-y-6"
    role="alert"
  >
    <div className="flex items-start gap-4">
      <div className="p-3 rounded-md bg-[var(--surface-alt)] text-[var(--accent)] border border-[var(--border-subtle)] shrink-0">
        <FiAlertCircle size={24} aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-bold text-[var(--accent)] px-2 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border-subtle)] uppercase">
            {error.code === 'RATE_LIMIT' ? 'HTTP 403 // RATE LIMIT' : 'API DISPATCH ERROR'}
          </span>
        </div>
        <h3 className="font-grotesk font-black text-xl sm:text-2xl text-[var(--text-primary)]">
          {error.code === 'RATE_LIMIT'
            ? t('github.rateLimitHeading')
            : t('github.errorHeading')}
        </h3>
        <p className="font-sans text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          {error.code === 'RATE_LIMIT'
            ? t('github.rateLimitMessage')
            : t('github.errorMessage')}
        </p>
      </div>
    </div>

    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
      <button
        type="button"
        onClick={onRetry}
        disabled={refreshing}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] font-mono text-xs font-bold text-[var(--text-primary)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
      >
        <FiRefreshCw
          size={14}
          className={refreshing ? 'animate-spin text-[var(--accent)]' : ''}
          aria-hidden="true"
        />
        <span>{t('github.retry')}</span>
      </button>

      <a
        href={GITHUB_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t('github.viewProfileAria')} (${t('nav.opensNewTab') || 'opens in a new tab'})`}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-mono text-xs font-bold transition-all shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
      >
        <SiGithub size={14} aria-hidden="true" />
        <span>{t('github.visitDirectly')}</span>
        <FiExternalLink size={13} aria-hidden="true" />
        <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
      </a>
    </div>
  </motion.div>
);

GithubErrorState.propTypes = {
  error: PropTypes.shape({
    code: PropTypes.string,
    message: PropTypes.string,
    remaining: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
  refreshing: PropTypes.bool.isRequired,
  onRetry: PropTypes.func.isRequired,
  getFadeMotion: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default GithubErrorState;
