import PropTypes from 'prop-types';
import OutputCard from './OutputCard';

const FormatTabPanel = ({
  isId,
  numberInput,
  setNumberInput,
  rupiahTextInput,
  setRupiahTextInput,
  formatResult,
}) => (
  <div className="space-y-5">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <label
          htmlFor="idkit-format-number"
          className="block font-mono text-xs text-[var(--text-secondary)] font-semibold"
        >
          {isId ? 'Angka Nominal (rupiah, terbilang, rupiahSingkat)' : 'Numeric Amount (rupiah, terbilang, rupiahSingkat)'}
        </label>
        <input
          id="idkit-format-number"
          type="text"
          inputMode="numeric"
          value={numberInput}
          onChange={(e) => setNumberInput(e.target.value)}
          className="w-full px-3.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] focus:border-[var(--accent)] font-mono text-sm text-[var(--text-primary)] outline-none transition-colors"
          placeholder="1250000"
        />
        <div className="flex flex-wrap gap-1.5">
          {['1250000', '999950', '2500000000', '-5000'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setNumberInput(preset)}
              className="px-2 py-0.5 rounded bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="idkit-parse-rupiah"
          className="block font-mono text-xs text-[var(--text-secondary)] font-semibold"
        >
          {isId ? 'String Rupiah (parseRupiah)' : 'Rupiah String (parseRupiah)'}
        </label>
        <input
          id="idkit-parse-rupiah"
          type="text"
          value={rupiahTextInput}
          onChange={(e) => setRupiahTextInput(e.target.value)}
          className="w-full px-3.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] focus:border-[var(--accent)] font-mono text-sm text-[var(--text-primary)] outline-none transition-colors"
          placeholder="Rp1.250.000,-"
        />
        <div className="flex flex-wrap gap-1.5">
          {['Rp1.250.000,-', 'Rp 2.500,50', '-Rp75.000', '1.50'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setRupiahTextInput(preset)}
              className="px-2 py-0.5 rounded bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <OutputCard label="rupiah(n)" value={formatResult.formattedRupiah} error={formatResult.formatError} />
      <OutputCard label="rupiahSingkat(n)" value={formatResult.shortRupiah} error={formatResult.formatError} />
      <OutputCard
        label="terbilang(n)"
        value={formatResult.terbilangText}
        error={formatResult.formatError}
        className="sm:col-span-2"
      />
      <OutputCard
        label="parseRupiah(str)"
        value={formatResult.parsedRupiah !== null ? String(formatResult.parsedRupiah) : 'null'}
        error={formatResult.parseError}
        badge={formatResult.parsedRupiah !== null ? 'valid' : 'null'}
        className="sm:col-span-2"
      />
    </div>
  </div>
);

FormatTabPanel.propTypes = {
  isId: PropTypes.bool.isRequired,
  numberInput: PropTypes.string.isRequired,
  setNumberInput: PropTypes.func.isRequired,
  rupiahTextInput: PropTypes.string.isRequired,
  setRupiahTextInput: PropTypes.func.isRequired,
  formatResult: PropTypes.shape({
    formattedRupiah: PropTypes.string,
    shortRupiah: PropTypes.string,
    terbilangText: PropTypes.string,
    formatError: PropTypes.string,
    parsedRupiah: PropTypes.number,
    parseError: PropTypes.string,
  }).isRequired,
};

export default FormatTabPanel;
