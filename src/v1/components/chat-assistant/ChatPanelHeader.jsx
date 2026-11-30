import PropTypes from 'prop-types';
import { IoClose } from 'react-icons/io5';
import { FiRotateCcw } from 'react-icons/fi';

const ChatPanelHeader = ({ hasMessages, onClearChat, closeBtnRef, onClose, t }) => (
  <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--surface-muted)] select-none">
    <div className="flex items-center gap-3 min-w-0">
      {/* macOS Traffic Lights */}
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
      </div>

      <span className="h-3.5 w-px bg-[var(--border)]" aria-hidden="true" />

      <div className="flex items-center gap-2 min-w-0">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span role="heading" aria-level="2" className="block font-grotesk font-black text-xs sm:text-sm text-[var(--text-primary)] uppercase tracking-wide truncate">
          {t('chatbot.title')}
        </span>
        <span className="font-mono text-[9px] text-[var(--accent)] font-semibold px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border-subtle)] uppercase tracking-wider shrink-0">
          {t('chatbot.badge')}
        </span>
      </div>
    </div>

    <div className="flex items-center gap-1 flex-shrink-0">
      {hasMessages && (
        <button
          type="button"
          onClick={onClearChat}
          aria-label={t('chatbot.clearChatAria')}
          title={t('chatbot.clearChatAria')}
          className="h-8 px-2.5 rounded-md flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] border border-transparent hover:border-[var(--border)] transition-colors cursor-pointer relative after:content-[''] after:absolute after:-inset-1 after:min-h-[44px] touch-manipulation focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <FiRotateCcw size={11} />
          <span className="hidden sm:inline">{t('chatbot.clearChat')}</span>
        </button>
      )}

      <button
        ref={closeBtnRef}
        type="button"
        id="chatbot-close-btn"
        onClick={onClose}
        aria-label={t('chatbot.closeAria')}
        data-cursor-label="Close"
        className="cursor-target w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer relative after:content-[''] after:absolute after:-inset-1 after:min-w-[44px] after:min-h-[44px] touch-manipulation focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
      >
        <IoClose size={17} />
      </button>
    </div>
  </div>
);

ChatPanelHeader.propTypes = {
  hasMessages: PropTypes.bool.isRequired,
  onClearChat: PropTypes.func.isRequired,
  closeBtnRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
  onClose: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default ChatPanelHeader;
