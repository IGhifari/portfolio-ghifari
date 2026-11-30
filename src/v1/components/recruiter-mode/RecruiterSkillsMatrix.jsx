import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FiLayers } from 'react-icons/fi';
import { techCategoriesData } from '../../../data/skills';

const RecruiterSkillsMatrix = ({ t, getFadeMotion }) => (
  <div className="lg:col-span-5 space-y-4">
    <motion.section {...getFadeMotion(0.12)} className="space-y-4">
      <div className="flex items-center gap-2.5 pb-2 border-b border-[var(--border-subtle)]">
        <FiLayers className="text-[var(--accent)]" size={16} aria-hidden="true" />
        <h2 className="font-grotesk font-black text-lg sm:text-xl text-[var(--text-primary)] uppercase tracking-tight">
          {t('recruiter.skillsTitle')}
        </h2>
      </div>

      <div className="p-5 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] space-y-5">
        {techCategoriesData.map((category) => (
          <div key={category.id} className="space-y-2">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-semibold text-[var(--text-primary)] tracking-wide">
                {category.title}
              </span>
              <span className="text-[10px] text-[var(--text-muted)] whitespace-nowrap shrink-0">
                {category.badge}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`font-mono text-xs px-2.5 py-1 rounded transition-colors ${
                    skill.highlight
                      ? 'bg-[var(--surface-alt)] border border-[var(--accent)]/50 text-[var(--accent)] font-semibold'
                      : 'bg-[var(--surface-alt)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Additional Engineering Practices Note */}
        <div className="pt-3 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)] space-y-1">
          <span className="text-[10px] uppercase tracking-wider block text-[var(--accent)] font-semibold">
            Core Standards &amp; Principles
          </span>
          <p className="leading-relaxed">
            Semantic HTML5 · WCAG 2.1 AA Accessibility · Responsive Layouts · RESTful API Conventions · Clean Git Commits.
          </p>
        </div>
      </div>
    </motion.section>
  </div>
);

RecruiterSkillsMatrix.propTypes = {
  t: PropTypes.func.isRequired,
  getFadeMotion: PropTypes.func.isRequired,
};

export default RecruiterSkillsMatrix;
