import PropTypes from 'prop-types';
import { IoSend } from 'react-icons/io5';
import { FiMessageSquare } from 'react-icons/fi';
import { MAX_INPUT_CHARS } from './chatAssistantHelpers';

const ChatInputForm = ({ input, setInput, isLoading, inputRef, onSubmit, t }) => (
  <form
    onSubmit={onSubmit}
    className="p-3.5 border-t border-[var(--border)] bg-[var(--surface-muted)]/95 backdrop-blur-md space-y-2 select-none"
  >
    <div className="flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] focus-within:border-[var(--accent)] focus-within:ring-1 focus-within:ring-[var(--accent)] transition-all shadow-inner">
      <span className="text-[var(--text-muted)] font-mono text-sm select-none">›</span>
      <input
        ref={inputRef}
        type="text"
        value={input}
        maxLength={MAX_INPUT_CHARS}
        onChange={(e) => setInput(e.target.value.slice(0, MAX_INPUT_CHARS))}
        disabled={isLoading}
        placeholder={t('chatbot.inputPlaceholder')}
        aria-label={t('chatbot.inputPlaceholder')}
        className="flex-1 min-w-0 h-7 bg-transparent border-0 text-xs sm:text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
      />

      <button
        type="submit"
        disabled={isLoading || input.trim().length === 0}
        aria-label={t('chatbot.sendAria')}
        className="w-8 h-8 min-w-[32px] min-h-[32px] rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-30 disabled:pointer-events-none text-[var(--accent-contrast)] flex items-center justify-center transition-all cursor-pointer flex-shrink-0 relative after:content-[''] after:absolute after:-inset-1 after:min-w-[44px] after:min-h-[44px] touch-manipulation focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] shadow-sm"
      >
        <IoSend size={12} className="translate-x-[0.5px]" />
      </button>
    </div>

    <div className="flex items-center justify-between px-1 font-mono text-[10px] text-[var(--text-muted)]">
      <span className="inline-flex items-center gap-1.5 truncate">
        <FiMessageSquare size={10} className="flex-shrink-0" />
        <span className="truncate">{t('chatbot.subtitle')}</span>
      </span>
      <span className="flex-shrink-0 ml-2">
        {input.length}/{MAX_INPUT_CHARS}
      </span>
    </div>
  </form>
);

ChatInputForm.propTypes = {
  input: PropTypes.string.isRequired,
  setInput: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  inputRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default ChatInputForm;
