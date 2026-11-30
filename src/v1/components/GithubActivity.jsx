import { useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { getFadeMotion as buildFadeMotion } from './github-activity/githubActivityHelpers';
import { useGithubActivity } from './github-activity/useGithubActivity';
import { useHeatmapKeyboardNav } from './github-activity/useHeatmapKeyboardNav';
import GithubSkeleton from './github-activity/GithubSkeleton';
import GithubErrorState from './github-activity/GithubErrorState';
import GithubProfileBento from './github-activity/GithubProfileBento';
import GithubContributionHeatmap from './github-activity/GithubContributionHeatmap';

const GithubActivity = () => {
  const shouldReduceMotion = useReducedMotion();
  const { language, t } = useLanguage();
  const [hoveredDay, setHoveredDay] = useState(null);

  const {
    profile,
    contributions,
    loading,
    refreshing,
    error,
    fromCache,
    avatarFailed,
    setAvatarFailed,
    loadData,
    handleRetry,
    monthHeaders,
    stats,
  } = useGithubActivity(language);

  const {
    gridCellsRef,
    focusedDayIndex,
    setFocusedDayIndex,
    handleCellKeyDown,
  } = useHeatmapKeyboardNav(contributions?.days, setHoveredDay);

  const getFadeMotion = useCallback(
    (delay = 0) => buildFadeMotion(shouldReduceMotion, delay),
    [shouldReduceMotion]
  );

  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-6 py-20 md:py-28 text-[var(--text-primary)]">
      {/* ==================================================
          SECTION HEADER: 06 / GITHUB ACTIVITY
          ================================================== */}
      <motion.header {...getFadeMotion(0)} className="mb-12 md:mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs md:text-sm font-semibold tracking-wider text-[var(--accent)] uppercase">
            {t('github.sectionTag')}
          </span>
          <span className="h-px w-8 bg-[var(--border)]" aria-hidden="true" />
          <span className="font-mono text-xs text-[var(--text-muted)] uppercase">
            {t('github.subTag')}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <h2 className="font-grotesk font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-[var(--text-primary)] uppercase leading-none">
            {t('github.heading')}
            <span className="text-[var(--accent)]">.</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
            {t('github.intro')}
          </p>
        </div>
      </motion.header>

      {/* ==================================================
          LOADING SKELETON STATE
          ================================================== */}
      {loading && !profile && <GithubSkeleton t={t} />}

      {/* ==================================================
          ERROR / RATE-LIMIT STATE
          ================================================== */}
      {!loading && error && (
        <GithubErrorState
          error={error}
          refreshing={refreshing}
          onRetry={handleRetry}
          getFadeMotion={getFadeMotion}
          t={t}
        />
      )}

      {/* ==================================================
          MAIN CONTENT (SUCCESS STATE)
          ================================================== */}
      {(!loading || profile) && !error && (
        <div className="space-y-8 md:space-y-10">
          {/* 1. Profile & Metric Highlights Bento Grid */}
          <GithubProfileBento
            profile={profile}
            contributions={contributions}
            stats={stats}
            fromCache={fromCache}
            avatarFailed={avatarFailed}
            onAvatarFailed={() => setAvatarFailed(true)}
            refreshing={refreshing}
            onRefresh={() => loadData(true)}
            language={language}
            t={t}
            getFadeMotion={getFadeMotion}
          />

          {/* 2. GitHub Contribution Calendar Heatmap Bento Window */}
          <GithubContributionHeatmap
            contributions={contributions}
            monthHeaders={monthHeaders}
            hoveredDay={hoveredDay}
            setHoveredDay={setHoveredDay}
            focusedDayIndex={focusedDayIndex}
            setFocusedDayIndex={setFocusedDayIndex}
            gridCellsRef={gridCellsRef}
            onCellKeyDown={handleCellKeyDown}
            language={language}
            t={t}
            getFadeMotion={getFadeMotion}
          />
        </div>
      )}
    </div>
  );
};

export default GithubActivity;
