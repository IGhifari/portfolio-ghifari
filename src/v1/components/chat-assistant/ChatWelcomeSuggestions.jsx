import PropTypes from 'prop-types';
import { FiCornerDownRight, FiShield } from 'react-icons/fi';

const ChatWelcomeSuggestions = ({ safeSuggestions, isLoading, onSelectSuggestion, t }) => (
  <div className="space-y-4">
    <div className="p-4 rounded-xl bg-[var(--surface-alt)]/80 border border-[var(--border)] space-y-2.5 shadow-sm relative overflow-hidden group">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] font-semibold">
          <FiShield size={12} />
          <span>STRICT KNOWLEDGE ENGINE</span>
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
      </div>
      <p className="font-grotesk font-black text-sm text-[var(--text-primary)] tracking-tight leading-snug">
        {t('chatbot.welcomeTitle')}
      </p>
      <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
        {t('chatbot.welcomeBody')}
      </p>
    </div>

    {safeSuggestions.length > 0 && (
      <div className="space-y-2">
        <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] px-1">
          {t('chatbot.suggestedLabel')}
        </span>
        <div className="flex flex-col gap-2">
          {safeSuggestions.map((question, idx) => (
            <button
              key={idx}
              type="button"
              disabled={isLoading}
              onClick={() => onSelectSuggestion(question)}
              className="group w-full text-left px-3.5 py-2.5 rounded-lg bg-[var(--surface-muted)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-150 flex items-center justify-between gap-2.5 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <span className="font-mono text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] leading-snug transition-colors flex-1">
                {question}
              </span>
              <FiCornerDownRight
                size={12}
                className="text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all shrink-0"
              />
            </button>
          ))}
        </div>
      </div>
    )}
  </div>
);

ChatWelcomeSuggestions.propTypes = {
  safeSuggestions: PropTypes.arrayOf(PropTypes.string).isRequired,
  isLoading: PropTypes.bool.isRequired,
  onSelectSuggestion: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default ChatWelcomeSuggestions;
