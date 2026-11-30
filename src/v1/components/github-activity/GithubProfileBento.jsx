import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FiActivity, FiExternalLink, FiFolder, FiRefreshCw, FiUsers, FiZap } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { GITHUB_PROFILE_URL } from '../../../services/githubService';
import { initialContributionsData } from '../../../data/githubContributions';
import { siteConfig } from '../../../config/site';
import { GITHUB_AVATAR_URL } from './githubActivityHelpers';

const GithubProfileBento = ({
  profile,
  contributions,
  stats,
  fromCache,
  avatarFailed,
  onAvatarFailed,
  refreshing,
  onRefresh,
  language,
  t,
  getFadeMotion,
}) => (
  <motion.div {...getFadeMotion(0.1)} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
    {/* Developer Profile Bento Card (7 cols) */}
    <div className="lg:col-span-7 bg-[var(--surface-muted)] border border-[var(--border)] rounded-xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden shadow-sm group">
      {/* Subtle ambient radial glow */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 bg-[var(--github-glow)] rounded-full blur-3xl transition-opacity group-hover:opacity-100 opacity-60"
        aria-hidden="true"
      />

      <div>
        <div className="flex items-start gap-4 sm:gap-5">
          {/* Avatar with Status Ring (strictly from GitHub API / GitHub Avatar CDN) */}
          <div className="relative shrink-0">
            {!avatarFailed ? (
              <img
                src={profile?.avatarUrl || GITHUB_AVATAR_URL}
                alt={profile?.name || siteConfig.name}
                width={64}
                height={64}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[var(--border)] object-cover shadow-sm bg-[var(--surface-alt)]"
                loading="lazy"
                onError={(e) => {
                  if (e.currentTarget.src !== GITHUB_AVATAR_URL) {
                    e.currentTarget.src = GITHUB_AVATAR_URL;
                  } else {
                    onAvatarFailed();
                  }
                }}
              />
            ) : (
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[var(--border)] bg-[var(--surface-alt)] flex items-center justify-center shadow-sm"
                aria-label={profile?.name || siteConfig.name}
              >
                <SiGithub size={28} className="text-[var(--text-secondary)]" aria-hidden="true" />
              </div>
            )}
            <span
              className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[var(--github-accent)] border-2 border-[var(--surface-muted)]"
              style={{ boxShadow: '0 0 0 2px var(--github-glow)' }}
              title={t('github.verifiedBadge')}
              aria-hidden="true"
            />
          </div>

          {/* Profile Name, Username, Badges */}
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-grotesk font-black text-xl sm:text-2xl text-[var(--text-primary)]">
                {profile?.name || siteConfig.name}
              </span>
              <span className="font-mono text-xs text-[var(--accent)] font-semibold">
                @{profile?.login || siteConfig.author.githubUsername}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] text-[var(--text-secondary)] px-2.5 py-0.5 rounded-md bg-[var(--surface-alt)] border border-[var(--border-subtle)] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--github-accent)]" aria-hidden="true" />
                {t('github.verifiedBadge')}
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] text-[var(--text-muted)] px-2.5 py-0.5 rounded-md bg-[var(--surface-alt)] border border-[var(--border-subtle)] font-medium">
                {fromCache ? t('github.cachedBadge') : t('github.liveBadge')}
              </span>
            </div>
          </div>
        </div>

        {/* Bio / Summary */}
        <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mt-4">
          {profile?.bio ||
            (language === 'id'
              ? 'Pengembang Full-Stack yang aktif membangun aplikasi web modern, performan tinggi, dan antarmuka digital yang mudah diakses.'
              : 'Full-Stack Developer actively building modern, high-performance web systems and accessible digital experiences.')}
        </p>
      </div>

      {/* Actions: Direct GitHub Profile & Refresh Button */}
      <div className="flex flex-wrap items-center gap-3 mt-6 pt-4 border-t border-[var(--border-subtle)]">
        <a
          href={profile?.profileUrl || GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('github.viewProfileAria')} (${t('nav.opensNewTab') || 'opens in a new tab'})`}
          data-cursor-label="Profile"
          className="cursor-target inline-flex items-center gap-2.5 px-5 py-2.5 rounded-md bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-primary)] hover:text-[var(--accent)] font-mono text-xs font-bold tracking-wide uppercase transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <SiGithub size={14} aria-hidden="true" />
          <span>{t('github.viewProfile')}</span>
          <FiExternalLink size={13} aria-hidden="true" />
          <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
        </a>

        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          title={t('github.refreshAria')}
          aria-label={t('github.refreshAria')}
          data-cursor-label="Refresh"
          className="cursor-target inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-secondary)] hover:text-[var(--accent)] font-mono text-xs font-bold transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <FiRefreshCw
            size={13}
            className={refreshing ? 'animate-spin text-[var(--accent)]' : ''}
            aria-hidden="true"
          />
          <span>{t('github.refresh')}</span>
        </button>
      </div>
    </div>

    {/* Metric Highlights 2x2 Bento Grid (5 cols) */}
    <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
      {/* Metric 1: Annual Contributions */}
      <div className="bg-[var(--surface-muted)] border border-[var(--border)] hover:border-[var(--border-hover)] rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-colors shadow-sm">
        <div className="flex items-center justify-between text-[var(--text-muted)]">
          <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
            {t('github.stats.contributions')}
          </span>
          <FiActivity size={15} className="text-[var(--github-accent)]" aria-hidden="true" />
        </div>
        <div className="mt-4">
          <div className="font-grotesk font-black text-2xl sm:text-3xl text-[var(--github-accent)] tracking-tight">
            {contributions?.total ?? initialContributionsData.total}
          </div>
          <p className="font-mono text-[10px] text-[var(--text-muted)] mt-1 truncate">
            {t('github.totalContributionsLabel')}
          </p>
        </div>
      </div>

      {/* Metric 2: Live Active Streak & Longest Streak */}
      <div className="bg-[var(--surface-muted)] border border-[var(--border)] hover:border-[var(--border-hover)] rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-colors shadow-sm">
        <div className="flex items-center justify-between text-[var(--text-muted)]">
          <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
            {t('github.stats.currentStreak')}
          </span>
          <FiZap size={15} className={stats.currentStreak > 0 ? 'text-amber-400 v1-animate-pulse' : 'text-[var(--text-muted)]'} aria-hidden="true" />
        </div>
        <div className="mt-4">
          <div className="font-grotesk font-black text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            {stats.currentStreak}{' '}
            <span className="text-xs font-mono font-normal text-[var(--text-muted)]">
              {t('github.stats.daysLabel')}
            </span>
          </div>
          <p className="font-mono text-[10px] text-[var(--text-muted)] mt-1 truncate">
            {language === 'id'
              ? `Terpanjang: ${stats.longestStreak} ${t('github.stats.daysLabel')} · ${stats.activeDays} aktif`
              : `Longest: ${stats.longestStreak} ${t('github.stats.daysLabel')} · ${stats.activeDays} active`}
          </p>
        </div>
      </div>

      {/* Metric 3: Public Repositories */}
      <div className="bg-[var(--surface-muted)] border border-[var(--border)] hover:border-[var(--border-hover)] rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-colors shadow-sm">
        <div className="flex items-center justify-between text-[var(--text-muted)]">
          <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
            {t('github.stats.repos')}
          </span>
          <FiFolder size={15} className="text-[var(--accent)]" aria-hidden="true" />
        </div>
        <div className="mt-4">
          <div className="font-grotesk font-black text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            {profile?.publicRepos != null ? profile.publicRepos : '22'}
          </div>
          <p className="font-mono text-[10px] text-[var(--text-muted)] mt-1 truncate">
            {t('github.stats.reposSub')}
          </p>
        </div>
      </div>

      {/* Metric 4: Followers / Network */}
      <div className="bg-[var(--surface-muted)] border border-[var(--border)] hover:border-[var(--border-hover)] rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-colors shadow-sm">
        <div className="flex items-center justify-between text-[var(--text-muted)]">
          <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
            {t('github.stats.followers')}
          </span>
          <FiUsers size={15} className="text-sky-400" aria-hidden="true" />
        </div>
        <div className="mt-4">
          <div className="font-grotesk font-black text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            {profile?.followers != null ? profile.followers : '22'}
          </div>
          <p className="font-mono text-[10px] text-[var(--text-muted)] mt-1 truncate">
            {profile?.following != null
              ? `${profile.following} ${t('github.stats.following')}`
              : '23 following'}
          </p>
        </div>
      </div>
    </div>
  </motion.div>
);

GithubProfileBento.propTypes = {
  profile: PropTypes.shape({
    login: PropTypes.string,
    name: PropTypes.string,
    avatarUrl: PropTypes.string,
    profileUrl: PropTypes.string,
    bio: PropTypes.string,
    publicRepos: PropTypes.number,
    followers: PropTypes.number,
    following: PropTypes.number,
  }),
  contributions: PropTypes.shape({
    total: PropTypes.number,
  }),
  stats: PropTypes.shape({
    currentStreak: PropTypes.number.isRequired,
    longestStreak: PropTypes.number.isRequired,
    activeDays: PropTypes.number.isRequired,
  }).isRequired,
  fromCache: PropTypes.bool.isRequired,
  avatarFailed: PropTypes.bool.isRequired,
  onAvatarFailed: PropTypes.func.isRequired,
  refreshing: PropTypes.bool.isRequired,
  onRefresh: PropTypes.func.isRequired,
  language: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  getFadeMotion: PropTypes.func.isRequired,
};

export default GithubProfileBento;
