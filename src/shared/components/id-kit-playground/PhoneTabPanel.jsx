import PropTypes from 'prop-types';
import OutputCard from './OutputCard';

const PhoneTabPanel = ({ isId, phoneInput, setPhoneInput, phoneResult }) => (
  <div className="space-y-5">
    <div className="space-y-2">
      <label
        htmlFor="idkit-phone-input"
        className="block font-mono text-xs text-[var(--text-secondary)] font-semibold"
      >
        {isId ? 'Nomor Seluler Indonesia (normalizePhone & detectOperator)' : 'Indonesian Mobile Number (normalizePhone & detectOperator)'}
      </label>
      <input
        id="idkit-phone-input"
        type="text"
        value={phoneInput}
        onChange={(e) => setPhoneInput(e.target.value)}
        className="w-full px-3.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] focus:border-[var(--accent)] font-mono text-sm text-[var(--text-primary)] outline-none transition-colors"
        placeholder="0812-3456-789"
      />
      <div className="flex flex-wrap gap-1.5">
        {['0812-3456-789', '+62 857-1234-5678', '087811112222', '089600001111', '021-555-1234'].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setPhoneInput(preset)}
            className="px-2 py-0.5 rounded bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer transition-colors"
          >
            {preset}
          </button>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <OutputCard
        label="normalizePhone(phone)"
        value={phoneResult.normalized ?? 'null'}
        error={phoneResult.error}
        badge={phoneResult.normalized ? 'E.164 +62' : 'null'}
        badgeOk={Boolean(phoneResult.normalized)}
      />
      <OutputCard
        label="detectOperator(phone)"
        value={JSON.stringify(phoneResult.operatorResult, null, 2)}
        error={phoneResult.error}
        isCode
        badge={
          phoneResult.operatorResult?.valid
            ? phoneResult.operatorResult.operator
            : phoneResult.operatorResult?.alasan || 'invalid'
        }
        badgeOk={Boolean(phoneResult.operatorResult?.valid)}
      />
    </div>
  </div>
);

PhoneTabPanel.propTypes = {
  isId: PropTypes.bool.isRequired,
  phoneInput: PropTypes.string.isRequired,
  setPhoneInput: PropTypes.func.isRequired,
  phoneResult: PropTypes.shape({
    normalized: PropTypes.string,
    operatorResult: PropTypes.shape({
      valid: PropTypes.bool,
      operator: PropTypes.string,
      alasan: PropTypes.string,
    }),
    error: PropTypes.string,
  }).isRequired,
};

export default PhoneTabPanel;
