import PropTypes from 'prop-types';
import { FiAlertCircle, FiArrowUpRight, FiRotateCcw, FiShield } from 'react-icons/fi';
import LatticeLoader from '../reactbits/LatticeLoader';
import { siteConfig } from '../../../config/site';

const ChatMessageList = ({
  messages,
  isLoading,
  language,
  onRetry,
  onNavigateToSection,
  messagesEndRef,
  t,
}) => (
  <>
    {messages.map((msg) => {
      const isUser = msg.role === 'user';
      return (
        <div
          key={msg.id}
          className={`flex flex-col ${
            isUser ? 'items-end' : 'items-start'
          }`}
        >
          {/* Role Mini Label */}
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1 px-1">
            {isUser ? (language === 'en' ? 'YOU' : 'ANDA') : siteConfig.bot.name}
          </span>

          {/* Message Bubble */}
          <div
            className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap break-words shadow-sm ${
              isUser
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-medium rounded-tr-xs'
                : msg.isError
                ? 'bg-red-500/10 border border-red-500/30 text-[var(--text-primary)] rounded-tl-xs'
                : 'bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text-primary)] rounded-tl-xs'
            }`}
          >
            {/* Strict Refusal / Guard Badge */}
            {!isUser && msg.meta?.refused && (
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 mb-2 rounded bg-[var(--surface-muted)] border border-[var(--border)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                <FiShield size={10} className="text-[var(--accent)]" />
                <span>{t('chatbot.strictGuardBadge')}</span>
              </div>
            )}

            {/* Error Indicator */}
            {msg.isError && (
              <div className="flex items-center gap-1.5 mb-1.5 font-mono text-[10px] uppercase tracking-wider text-red-400">
                <FiAlertCircle size={12} />
                <span>ERROR</span>
              </div>
            )}

            <div>{msg.content}</div>

            {/* Retry Button for Failed Request */}
            {msg.isError && msg.retryQuery && (
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onRetry(msg.retryQuery, { isRetry: true })}
                className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[var(--surface)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--accent)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <FiRotateCcw size={11} />
                <span>{t('chatbot.retryBtn')}</span>
              </button>
            )}

            {/* Verified Source References */}
            {!isUser &&
              Array.isArray(msg.sources) &&
              msg.sources.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] space-y-1.5">
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
                    {t('chatbot.sourcesLabel')}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.sources.map((src) => (
                      <button
                        key={src.id}
                        type="button"
                        onClick={() => onNavigateToSection(src.sectionId)}
                        title={`${t('chatbot.jumpToSection')} ${src.sectionId}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--surface-muted)] hover:bg-[var(--surface-hover)] border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all cursor-pointer shadow-2xs"
                      >
                        <span className="truncate max-w-[190px]">
                          {src.title}
                        </span>
                        {src.sectionId && (
                          <FiArrowUpRight
                            size={10}
                            className="flex-shrink-0"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      );
    })}

    {/* Loading / Thinking Indicator with React Bits LatticeLoader */}
    {isLoading && (
      <div className="flex flex-col items-start">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1 px-1">
          {siteConfig.bot.name}
        </span>
        <div className="inline-flex items-center px-3 py-2 rounded-xl rounded-bl-xs bg-[var(--surface-alt)] border border-[var(--border)] text-xs font-mono text-[var(--text-secondary)] shadow-sm">
          <LatticeLoader
            status="working"
            label={t('chatbot.thinking') || 'Thinking...'}
            doneLabel="Done in"
            errorLabel="Failed after"
            pattern="orbit"
            grid={3}
            shape="round"
            color="var(--accent)"
            doneColor="#22c55e"
            errorColor="#ef4444"
            cellSize={5}
            gap={2}
            fontSize={12}
            step={90}
            idleOpacity={0.18}
            glow={false}
            showTimer={true}
          />
        </div>
      </div>
    )}

    <div ref={messagesEndRef} />
  </>
);

ChatMessageList.propTypes = {
  messages: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      role: PropTypes.string.isRequired,
      content: PropTypes.string,
      isError: PropTypes.bool,
      retryQuery: PropTypes.string,
      meta: PropTypes.shape({
        refused: PropTypes.bool,
      }),
      sources: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.string,
          title: PropTypes.string,
          sectionId: PropTypes.string,
        })
      ),
    })
  ).isRequired,
  isLoading: PropTypes.bool.isRequired,
  language: PropTypes.string.isRequired,
  onRetry: PropTypes.func.isRequired,
  onNavigateToSection: PropTypes.func.isRequired,
  messagesEndRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
  t: PropTypes.func.isRequired,
};

export default ChatMessageList;
