import PropTypes from 'prop-types';
import { IoSparklesSharp } from 'react-icons/io5';

const ChatLauncherButton = ({ launcherBtnRef, isOpen, onOpen, t }) => (
  <button
    ref={launcherBtnRef}
    type="button"
    id="chatbot-launcher-btn"
    aria-haspopup="dialog"
    aria-expanded={isOpen}
    onClick={onOpen}
    aria-label={t('chatbot.openAria')}
    data-cursor-label="AI Chat"
    className="cursor-target group flex items-center gap-3 h-12 px-4 rounded-full bg-[var(--surface)]/95 backdrop-blur-2xl border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-primary)] shadow-[0_12px_36px_-8px_rgba(0,0,0,0.5)] hover:shadow-[0_16px_40px_-6px_rgba(0,0,0,0.65)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
  >
    <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] transition-transform duration-200 group-hover:scale-105 shadow-sm">
      <IoSparklesSharp size={13} />
      <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>
    </span>

    <span className="font-mono font-bold text-xs tracking-wider uppercase text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
      {t('chatbot.launcherLabel')}
    </span>
  </button>
);

ChatLauncherButton.propTypes = {
  launcherBtnRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
  isOpen: PropTypes.bool.isRequired,
  onOpen: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default ChatLauncherButton;
