import PropTypes from 'prop-types';
import { FiCheckCircle } from 'react-icons/fi';

const OutputCard = ({ label, value, error = null, isCode = false, badge = null, badgeOk = true, className = '' }) => {
  return (
    <div
      className={`p-3.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-2 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">{label}</span>
        {badge && !error && (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] border ${
              badgeOk
                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/60'
                : 'bg-[var(--surface-alt)] text-[var(--text-muted)] border-[var(--border-subtle)]'
            }`}
          >
            {badgeOk && <FiCheckCircle size={10} aria-hidden="true" />}
            <span>{badge}</span>
          </span>
        )}
      </div>

      {error ? (
        <p className="font-mono text-xs text-red-400">{error}</p>
      ) : isCode ? (
        <pre className="font-mono text-xs text-[var(--text-primary)] whitespace-pre-wrap break-words leading-relaxed m-0">
          {value}
        </pre>
      ) : (
        <p className="font-mono text-xs sm:text-sm text-[var(--text-primary)] break-words leading-relaxed">
          {value}
        </p>
      )}
    </div>
  );
};

OutputCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
  error: PropTypes.string,
  isCode: PropTypes.bool,
  badge: PropTypes.string,
  badgeOk: PropTypes.bool,
  className: PropTypes.string,
};

export default OutputCard;
