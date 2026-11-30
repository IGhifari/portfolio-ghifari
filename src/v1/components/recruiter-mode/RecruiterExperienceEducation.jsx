import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FiBookOpen, FiBriefcase, FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import { RouterLink } from '../../../context/RouterContext';
import { experiences } from '../../../data/experience';
import { educationMetadata } from '../../../data/education';
import { resolveLocalizedValue } from './recruiterModeHelpers';

const RecruiterExperienceEducation = ({ language, t, getFadeMotion }) => (
  <div className="lg:col-span-7 space-y-8">
    {/* Work Experience Section */}
    <motion.section {...getFadeMotion(0.1)} className="space-y-4">
      <div className="flex items-center gap-2.5 pb-2 border-b border-[var(--border-subtle)]">
        <FiBriefcase className="text-[var(--accent)]" size={16} aria-hidden="true" />
        <h2 className="font-grotesk font-black text-lg sm:text-xl text-[var(--text-primary)] uppercase tracking-tight">
          {t('recruiter.experienceTitle')}
        </h2>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="p-5 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] space-y-4 hover:border-[var(--border)] transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold text-[var(--accent)] px-2 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border-subtle)] uppercase">
                    {resolveLocalizedValue(exp.type, language)}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {resolveLocalizedValue(exp.duration, language)}
                  </span>
                </div>
                <h3 className="font-grotesk font-bold text-base sm:text-lg text-[var(--text-primary)] mt-1.5">
                  {resolveLocalizedValue(exp.role, language)}
                </h3>
                <p className="font-mono text-xs text-[var(--accent)] font-semibold">
                  {exp.company}
                </p>
              </div>

              <div className="font-mono text-xs text-[var(--text-muted)] sm:text-right shrink-0">
                <span>{resolveLocalizedValue(exp.period, language)}</span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {resolveLocalizedValue(exp.description, language)}
            </p>

            {/* Key contributions */}
            <div className="space-y-1.5 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block font-semibold">
                {t('experience.responsibilitiesHeader')}
              </span>
              <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] list-none p-0 m-0 font-sans">
                {(resolveLocalizedValue(exp.responsibilities, language) || []).map((resp, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2 leading-relaxed">
                    <FiCheckCircle size={13} className="text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Badges & Certificate Action */}
            <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {exp.projectRef && (
                <RouterLink
                  to={`/study-case/${exp.projectRef}`}
                  data-cursor-label="Study"
                  className="cursor-target font-mono text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1 font-semibold"
                >
                  <span>{t('recruiter.readCaseStudy')}</span>
                  <FiExternalLink size={11} aria-hidden="true" />
                </RouterLink>
              )}
            </div>
          </article>
        ))}
      </div>
    </motion.section>

    {/* Formal Education Section */}
    <motion.section {...getFadeMotion(0.15)} className="space-y-4">
      <div className="flex items-center gap-2.5 pb-2 border-b border-[var(--border-subtle)]">
        <FiBookOpen className="text-[var(--accent)]" size={16} aria-hidden="true" />
        <h2 className="font-grotesk font-black text-lg sm:text-xl text-[var(--text-primary)] uppercase tracking-tight">
          {t('recruiter.educationTitle')}
        </h2>
      </div>

      <div className="space-y-3">
        {/* Universitas Gunadarma */}
        <div className="p-4 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="font-grotesk font-bold text-sm sm:text-base text-[var(--text-primary)]">
                {educationMetadata.gunadarma.institution}
              </span>
              <span className="font-mono text-[10px] text-emerald-400 px-2 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border-subtle)] font-semibold">
                {t('education.statusValue')}
              </span>
            </div>
            <p className="font-mono text-xs text-[var(--accent)]">
              {t('education.major')} · {t('education.faculty')}
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
            {t('education.timelineValue')}
          </span>
        </div>

        {/* SMKN 1 Cibinong */}
        <div className="p-4 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="font-grotesk font-bold text-sm sm:text-base text-[var(--text-primary)]">
              {educationMetadata.smkn1Cibinong.institution}
            </span>
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              {t('education.cibinongMajor')}
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
            {educationMetadata.smkn1Cibinong.period}
          </span>
        </div>
      </div>
    </motion.section>
  </div>
);

RecruiterExperienceEducation.propTypes = {
  language: PropTypes.string.isRequired,
  t: PropTypes.func.isRequired,
  getFadeMotion: PropTypes.func.isRequired,
};

export default RecruiterExperienceEducation;
