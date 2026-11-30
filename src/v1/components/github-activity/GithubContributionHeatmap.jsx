import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FiCalendar } from 'react-icons/fi';
import { initialContributionsData } from '../../../data/githubContributions';
import { siteConfig } from '../../../config/site';
import { DAY_LABELS, formatDayTooltip, getCellClass } from './githubActivityHelpers';

const GithubContributionHeatmap = ({
  contributions,
  monthHeaders,
  hoveredDay,
  setHoveredDay,
  focusedDayIndex,
  setFocusedDayIndex,
  gridCellsRef,
  onCellKeyDown,
  language,
  t,
  getFadeMotion,
}) => (
  <motion.div
    {...getFadeMotion(0.15)}
    className="bg-[var(--surface-muted)] border border-[var(--border)] rounded-xl overflow-hidden shadow-sm"
  >
    {/* macOS Window Header Frame */}
    <div className="px-4 py-3 bg-[var(--surface-alt)] border-b border-[var(--border)] flex items-center justify-between select-none">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
      </div>

      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] text-[var(--text-muted)] tracking-wider">
          git log --graph --oneline // {siteConfig.author.githubUsername.toLowerCase()}/contributions
        </span>
      </div>

      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--github-accent)] font-semibold">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--github-accent)] v1-animate-pulse" aria-hidden="true" />
        <span>
          {contributions?.total || initialContributionsData.total} {t('github.totalContributionsLabel')}
        </span>
      </div>
    </div>

    <div className="p-6 sm:p-8 space-y-6">
      {/* Heatmap Grid Container with Horizontal Scroll */}
      <div className="overflow-x-auto pb-3 pt-1 scrollbar-thin">
        <div className="min-w-[760px] inline-block">
          {/* Month labels row */}
          <div className="flex items-center ml-8 mb-2 font-mono text-[10px] text-[var(--text-muted)] select-none h-4 relative">
            {monthHeaders.map((m, idx) => (
              <span
                key={`${m.label}-${idx}`}
                className="absolute"
                style={{ left: `${m.colIdx * 14}px` }}
              >
                {m.label}
              </span>
            ))}
          </div>

          {/* Day labels + Week columns matrix */}
          <div className="flex gap-2">
            {/* Day of week labels (Sun..Sat, showing Mon, Wed, Fri) */}
            <div className="flex flex-col justify-between py-[1px] font-mono text-[9px] text-[var(--text-muted)] select-none w-6 shrink-0 leading-none h-[98px]">
              {(DAY_LABELS[language] || DAY_LABELS.id).map((dayLabel, idx) => (
                <span key={idx} className="h-3 flex items-center">
                  {dayLabel}
                </span>
              ))}
            </div>

            {/* 53 Columns of 7 days (Sunday = row 0, Saturday = row 6) */}
            <div
              className="grid grid-rows-7 grid-flow-col gap-[3px]"
              role="grid"
              aria-label={
                language === 'id'
                  ? `Kalender kontribusi GitHub untuk ${siteConfig.author.githubUsername} (${contributions?.total || initialContributionsData.total} kontribusi). Gunakan tombol panah untuk berpindah hari.`
                  : `GitHub contribution heatmap for ${siteConfig.author.githubUsername} (${contributions?.total || initialContributionsData.total} contributions). Use arrow keys to navigate days.`
              }
            >
              {contributions.days.map((day, idx) => {
                const tooltipText = formatDayTooltip(day, language);
                const isFocused = idx === focusedDayIndex;
                return (
                  <div
                    key={day.date || idx}
                    ref={(el) => {
                      gridCellsRef.current[idx] = el;
                    }}
                    role="gridcell"
                    tabIndex={isFocused ? 0 : -1}
                    title={tooltipText}
                    aria-label={tooltipText}
                    aria-selected={isFocused}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onFocus={() => {
                      setFocusedDayIndex(idx);
                      setHoveredDay(day);
                    }}
                    onBlur={() => setHoveredDay(null)}
                    onKeyDown={(e) => onCellKeyDown(e, idx)}
                    className={`w-[11px] h-[11px] rounded-[2px] hover:scale-125 hover:z-20 transition-all duration-150 cursor-pointer relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--github-accent)] focus-visible:z-10 ${getCellClass(
                      day.level
                    )}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Hover preview bar + Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)] font-mono text-xs">
        {/* Active hover info badge */}
        <div className="min-h-[2rem] flex items-center">
          {hoveredDay ? (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text-primary)] font-mono text-xs font-semibold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[var(--github-accent)] v1-animate-pulse" aria-hidden="true" />
              <span>{formatDayTooltip(hoveredDay, language)}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[var(--surface-alt)]/60 border border-[var(--border-subtle)] text-[var(--text-muted)] font-mono text-[11px]">
              <FiCalendar size={13} className="text-[var(--text-muted)]" aria-hidden="true" />
              <span>
                {language === 'id'
                  ? 'Arahkan kursor atau navigasi dengan tombol panah untuk inspeksi komit harian.'
                  : 'Hover over squares or use arrow keys to inspect daily commits.'}
              </span>
            </div>
          )}
        </div>

        {/* Legend: Less -> More */}
        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto text-[11px]">
          <span className="text-[var(--text-muted)]">{t('github.legendLess')}</span>
          <div
            className="flex items-center gap-1.5 p-1 rounded-md bg-[var(--surface-alt)] border border-[var(--border-subtle)]"
            aria-hidden="true"
          >
            <div
              className="w-2.5 h-2.5 rounded-[2px] bg-[var(--surface-alt)] border border-[var(--border-subtle)]"
              title="Level 0: No contributions"
            />
            <div
              className="w-2.5 h-2.5 rounded-[2px] github-cell-level-1"
              title="Level 1: 1-3 contributions"
            />
            <div
              className="w-2.5 h-2.5 rounded-[2px] github-cell-level-2"
              title="Level 2: 4-9 contributions"
            />
            <div
              className="w-2.5 h-2.5 rounded-[2px] github-cell-level-3"
              title="Level 3: 10-19 contributions"
            />
            <div
              className="w-2.5 h-2.5 rounded-[2px] github-cell-level-4"
              title="Level 4: 20+ contributions"
            />
          </div>
          <span className="text-[var(--text-muted)]">{t('github.legendMore')}</span>
        </div>
      </div>
    </div>
  </motion.div>
);

GithubContributionHeatmap.propTypes = {
  contributions: PropTypes.shape({
    total: PropTypes.number,
    days: PropTypes.arrayOf(
      PropTypes.shape({
        date: PropTypes.string,
        level: PropTypes.number,
        count: PropTypes.number,
      })
    ).isRequired,
  }).isRequired,
  monthHeaders: PropTypes.arrayOf(
    PropTypes.shape({
      colIdx: PropTypes.number.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  hoveredDay: PropTypes.shape({
    date: PropTypes.string,
    level: PropTypes.number,
    count: PropTypes.number,
  }),
  setHoveredDay: PropTypes.func.isRequired,
  focusedDayIndex: PropTypes.number.isRequired,
  setFocusedDayIndex: PropTypes.func.isRequired,
  gridCellsRef: PropTypes.shape({ current: PropTypes.array }).isRequired,
  onCellKeyDown: PropTypes.func.isRequired,
  language: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  getFadeMotion: PropTypes.func.isRequired,
};

export default GithubContributionHeatmap;
