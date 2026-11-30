import { formatRepoDate } from '../../../services/githubService';
import { siteConfig } from '../../../config/site';

export const GITHUB_AVATAR_URL = `https://avatars.githubusercontent.com/${siteConfig.author.githubUsername}?v=4`;

export const MONTH_LABELS = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export const DAY_LABELS = {
  id: ['', 'Sen', '', 'Rab', '', 'Jum', ''],
  en: ['', 'Mon', '', 'Wed', '', 'Fri', ''],
};

const EASE_CURVE = [0.16, 1, 0.3, 1];

export const getFadeMotion = (shouldReduceMotion, delay = 0) => {
  if (shouldReduceMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0 },
    };
  }
  return {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.5, delay, ease: EASE_CURVE },
  };
};

export const groupWeeks = (days = []) => {
  const grouped = [];
  for (let i = 0; i < days.length; i += 7) {
    grouped.push(days.slice(i, i + 7));
  }
  return grouped;
};

export const computeMonthHeaders = (weeks, language) => {
  const headers = [];
  let lastMonth = -1;
  weeks.forEach((week, colIdx) => {
    for (const day of week) {
      if (!day?.date) continue;
      const m = new Date(day.date).getUTCMonth();
      if (m !== lastMonth) {
        lastMonth = m;
        const monthName = (MONTH_LABELS[language] || MONTH_LABELS.id)[m];
        headers.push({ colIdx, label: monthName });
        break;
      }
    }
  });
  return headers;
};

// GitHub contribution levels (official green by default, adapted to active seasonal theme)
export const getCellClass = (level = 0) => {
  if (level >= 1 && level <= 4) {
    return `github-cell-level-${level}`;
  }
  return 'bg-[var(--surface-alt)] border border-[var(--border-subtle)] hover:border-[var(--border)]';
};

export const formatDayTooltip = (day, language) => {
  if (!day) return '';
  const dateFormatted = formatRepoDate(day.date, language);
  if (day.count > 0) {
    return language === 'id'
      ? `${day.count} kontribusi pada ${dateFormatted}`
      : `${day.count} contribution${day.count > 1 ? 's' : ''} on ${dateFormatted}`;
  }
  return language === 'id'
    ? `Tidak ada kontribusi pada ${dateFormatted}`
    : `No contributions on ${dateFormatted}`;
};
