import { FiArrowUp, FiGithub, FiLinkedin, FiInstagram, FiMail, FiBriefcase, FiBox } from 'react-icons/fi';
import { RouterLink } from '../../context/RouterContext';
import LastUpdated from './LastUpdated';
import { useLanguage } from '../../context/LanguageContext';
import { siteConfig, ENABLE_3D_GAME } from '../../config/site';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const footerLinks = [
    { label: 'GitHub', href: siteConfig.author.github, icon: <FiGithub size={15} /> },
    { label: 'LinkedIn', href: siteConfig.author.linkedin, icon: <FiLinkedin size={15} /> },
    { label: 'Instagram', href: siteConfig.author.instagram, icon: <FiInstagram size={15} /> },
    { label: 'Email', href: `mailto:${siteConfig.author.email}`, icon: <FiMail size={15} /> },
  ];

  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] py-12 lg:py-16 text-[var(--text-secondary)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-10">
        {/* Top Tier: Identity & Back to Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-grotesk font-black text-2xl tracking-tight text-[var(--text-primary)]">
                {siteConfig.brandName}<span className="text-[var(--accent)]">.</span>
              </span>
            </div>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              {t('footer.role')}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor-label="Top"
              className="cursor-target group inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[var(--surface-muted)] border border-[var(--border)] hover:border-[var(--border-hover)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
              title={t('footer.backToTopAria')}
            >
              <span>{t('footer.backToTop')}</span>
              <FiArrowUp size={13} className="text-[var(--accent)] group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Middle Tier: Social Navigation & Architecture Note */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs font-mono">
          <nav aria-label="Footer Social Links" className="flex flex-wrap items-center gap-4 sm:gap-5">
            <RouterLink
              to="/recruiter"
              data-cursor-label="Recruiter"
              className="cursor-target inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] py-1 rounded font-semibold"
            >
              <FiBriefcase size={14} aria-hidden="true" />
              <span>{t('nav.recruiter')}</span>
            </RouterLink>
            {ENABLE_3D_GAME && (
              <RouterLink
                to={language === 'en' ? '/en/play' : '/play'}
                data-cursor-label="Play 3D"
                className="cursor-target inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] py-1 rounded font-semibold"
              >
                <FiBox size={14} className="text-[var(--accent)]" aria-hidden="true" />
                <span>{t('nav.play')}</span>
              </RouterLink>
            )}
            <span className="text-[var(--border)] select-none hidden sm:inline" aria-hidden="true">|</span>
            {footerLinks.map((link) => {
              const isExternal = !link.href.startsWith('mailto:');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  data-cursor-label={link.label}
                  className="cursor-target inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] py-1 rounded"
                >
                  {link.icon}
                  <span>{link.label}</span>
                  {isExternal && (
                    <span className="sr-only"> ({t('nav.opensNewTab') || 'opens in a new tab'})</span>
                  )}
                </a>
              );
            })}
          </nav>

          <p className="text-[var(--text-muted)] text-xs">
            {t('footer.creditsText')} <span className="text-[var(--text-primary)]">React 18</span>, <span className="text-[var(--text-primary)]">Vite</span> &amp; <span className="text-[var(--text-primary)]">Tailwind CSS</span>
          </p>
        </div>

        {/* Bottom Tier: Copyright & Last Updated */}
        <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <p>
            &copy; {currentYear} {siteConfig.name}. {t('footer.copyright')}
          </p>

          <div className="flex items-center gap-3">
            <LastUpdated />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
