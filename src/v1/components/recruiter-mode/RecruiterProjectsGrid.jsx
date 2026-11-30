import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiExternalLink, FiGithub, FiShield } from 'react-icons/fi';
import { SiNpm } from 'react-icons/si';
import { RouterLink } from '../../../context/RouterContext';
import { selectedProjects } from '../../../data/projects';
import { resolveLocalizedValue } from './recruiterModeHelpers';

const RecruiterProjectsGrid = ({ language, t, getFadeMotion }) => {
  // Curate top 4 projects for executive scanability
  const showcasedProjects = selectedProjects.slice(0, 4);

  return (
    <motion.section {...getFadeMotion(0.2)} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
        <div>
          <div className="flex items-center gap-2">
            <FiAward className="text-[var(--accent)]" size={16} aria-hidden="true" />
            <h2 className="font-grotesk font-black text-xl sm:text-2xl text-[var(--text-primary)] uppercase tracking-tight">
              {t('recruiter.projectsTitle')}
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--text-secondary)] mt-1">
            {t('recruiter.projectsSubtitle')}
          </p>
        </div>

        <RouterLink
          to="/study-case"
          data-cursor-label="Explore"
          className="cursor-target font-mono text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1 font-semibold self-start sm:self-auto"
        >
          <span>{language === 'id' ? 'Lihat Semua Proyek' : 'View Full Catalog'}</span>
          <FiExternalLink size={12} aria-hidden="true" />
        </RouterLink>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {showcasedProjects.map((project) => {
          const isInternship = project.id === 'project-management';

          return (
            <article
              key={project.id}
              className="p-5 sm:p-6 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] hover:border-[var(--border)] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold text-[var(--accent)] tracking-wider uppercase">
                    {resolveLocalizedValue(project.category, language)}
                  </span>
                  {isInternship && (
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-950/80 text-blue-300 border border-blue-800 tracking-wider flex items-center gap-1">
                      <FiShield size={10} aria-hidden="true" />
                      <span>PT. AMA SALAM</span>
                    </span>
                  )}
                </div>

                <h3 className="font-grotesk font-bold text-lg sm:text-xl text-[var(--text-primary)]">
                  {project.title}
                </h3>

                {project.subtitle && (
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {resolveLocalizedValue(project.subtitle, language)}
                  </p>
                )}

                <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {resolveLocalizedValue(project.description, language)}
                </p>

                {/* Internal Enterprise Confidentiality Notice */}
                {isInternship && (
                  <div className="p-3 rounded bg-[var(--surface-alt)] border-l-2 border-l-blue-500 border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)] space-y-1">
                    <span className="text-blue-400 font-semibold uppercase block">
                      {t('recruiter.internalBadge')}
                    </span>
                    <p>{t('recruiter.internalNote')}</p>
                  </div>
                )}

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links Row */}
              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                <RouterLink
                  to={`/study-case/${project.id}`}
                  data-cursor-label="Study"
                  className="cursor-target inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--accent)] hover:underline"
                >
                  <FiBookOpen size={12} aria-hidden="true" />
                  <span>{t('recruiter.readCaseStudy')}</span>
                </RouterLink>

                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label="Code"
                      className="cursor-target inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors p-1"
                      title="GitHub Repository"
                    >
                      <FiGithub size={13} aria-hidden="true" />
                      <span>Code</span>
                      <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
                    </a>
                  )}

                  {project.npm && (
                    <a
                      href={project.npm}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label="npm"
                      className="cursor-target inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors p-1"
                      title="npm Package"
                    >
                      <SiNpm size={13} aria-hidden="true" />
                      <span>npm</span>
                      <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label="Live Demo"
                      className="cursor-target inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors p-1"
                      title="Live Demo"
                    >
                      <span>Live</span>
                      <FiExternalLink size={11} aria-hidden="true" />
                      <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </motion.section>
  );
};

RecruiterProjectsGrid.propTypes = {
  language: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  getFadeMotion: PropTypes.func.isRequired,
};

export default RecruiterProjectsGrid;
