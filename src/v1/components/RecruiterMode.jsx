import { useCallback } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { getFadeMotion as buildFadeMotion } from './recruiter-mode/recruiterModeHelpers';
import { useRecruiterMode } from './recruiter-mode/useRecruiterMode';
import RecruiterHeader from './recruiter-mode/RecruiterHeader';
import RecruiterExperienceEducation from './recruiter-mode/RecruiterExperienceEducation';
import RecruiterSkillsMatrix from './recruiter-mode/RecruiterSkillsMatrix';
import RecruiterProjectsGrid from './recruiter-mode/RecruiterProjectsGrid';
import RecruiterContactCta from './recruiter-mode/RecruiterContactCta';

const RecruiterMode = () => {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const { copiedEmail, copyEmailToClipboard } = useRecruiterMode(language);

  const getFadeMotion = useCallback(
    (delay = 0) => buildFadeMotion(shouldReduceMotion, delay),
    [shouldReduceMotion]
  );

  return (
    <div className="w-full min-h-screen text-[var(--text-primary)] pt-24 pb-20 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-10 sm:space-y-12">
        {/* 1 & 2. Top Bar + Executive Summary & Profile Header */}
        <RecruiterHeader
          copiedEmail={copiedEmail}
          onCopyEmail={copyEmailToClipboard}
          t={t}
          getFadeMotion={getFadeMotion}
        />

        {/* 3. Two-Column Grid: Experience & Education + Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <RecruiterExperienceEducation
            language={language}
            t={t}
            getFadeMotion={getFadeMotion}
          />
          <RecruiterSkillsMatrix
            t={t}
            getFadeMotion={getFadeMotion}
          />
        </div>

        {/* 4. Selected Featured Projects */}
        <RecruiterProjectsGrid
          language={language}
          t={t}
          getFadeMotion={getFadeMotion}
        />

        {/* 5. Recruiter CTA & Contact Section */}
        <RecruiterContactCta
          t={t}
          getFadeMotion={getFadeMotion}
        />
      </div>
    </div>
  );
};

export default RecruiterMode;
