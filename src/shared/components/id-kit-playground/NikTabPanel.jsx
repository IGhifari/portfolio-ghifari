import PropTypes from 'prop-types';
import OutputCard from './OutputCard';

const NikTabPanel = ({ isId, nikInput, setNikInput, nikResult }) => (
  <div className="space-y-5">
    <div className="space-y-2">
      <label
        htmlFor="idkit-nik-input"
        className="block font-mono text-xs text-[var(--text-secondary)] font-semibold"
      >
        {isId ? 'Input NIK Fiktif 16 Digit (parseNIK & maskNIK)' : 'Fictional 16-Digit NIK Input (parseNIK & maskNIK)'}
      </label>
      <input
        id="idkit-nik-input"
        type="text"
        value={nikInput}
        onChange={(e) => setNikInput(e.target.value)}
        className="w-full px-3.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] focus:border-[var(--accent)] font-mono text-sm text-[var(--text-primary)] outline-none transition-colors"
        placeholder="3171011505900001"
      />
      <div className="flex flex-wrap gap-1.5">
        {[
          { val: '3171011505900001', hint: 'DKI Jakarta (L)' },
          { val: '3271015505950002', hint: 'Jawa Barat (P)' },
          { val: '9971011505900001', hint: isId ? 'Provinsi invalid' : 'Invalid province' },
        ].map((preset) => (
          <button
            key={preset.val}
            type="button"
            onClick={() => setNikInput(preset.val)}
            className="px-2 py-0.5 rounded bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer transition-colors"
          >
            {preset.val} ({preset.hint})
          </button>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <OutputCard
        label="maskNIK(nik)"
        value={nikResult.masked}
        error={nikResult.error}
      />
      <OutputCard
        label="parseNIK(nik)"
        value={JSON.stringify(nikResult.parsed, null, 2)}
        error={nikResult.error}
        isCode
        badge={nikResult.parsed?.valid ? 'valid: true' : `alasan: ${nikResult.parsed?.alasan || 'error'}`}
        badgeOk={Boolean(nikResult.parsed?.valid)}
      />
    </div>
  </div>
);

NikTabPanel.propTypes = {
  isId: PropTypes.bool.isRequired,
  nikInput: PropTypes.string.isRequired,
  setNikInput: PropTypes.func.isRequired,
  nikResult: PropTypes.shape({
    masked: PropTypes.string,
    parsed: PropTypes.shape({
      valid: PropTypes.bool,
      alasan: PropTypes.string,
    }),
    error: PropTypes.string,
  }).isRequired,
};

export default NikTabPanel;
