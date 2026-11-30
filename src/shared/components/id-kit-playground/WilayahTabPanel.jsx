import PropTypes from 'prop-types';

const WilayahTabPanel = ({ isId, wilayahQuery, setWilayahQuery, wilayahResult }) => (
  <div className="space-y-5">
    <div className="space-y-2">
      <label
        htmlFor="idkit-wilayah-query"
        className="block font-mono text-xs text-[var(--text-secondary)] font-semibold"
      >
        {isId ? 'Cari Provinsi atau Kab/Kota Kemendagri (cariWilayah)' : 'Search Kemendagri Province or Regency/City (cariWilayah)'}
      </label>
      <input
        id="idkit-wilayah-query"
        type="text"
        value={wilayahQuery}
        onChange={(e) => setWilayahQuery(e.target.value)}
        className="w-full px-3.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] focus:border-[var(--accent)] font-mono text-sm text-[var(--text-primary)] outline-none transition-colors"
        placeholder="sorong"
      />
      <div className="flex flex-wrap gap-1.5">
        {['sorong', 'bogor', 'papua', 'bandung', 'jakarta'].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setWilayahQuery(preset)}
            className="px-2 py-0.5 rounded bg-[var(--surface-alt)] hover:bg-[var(--surface-hover)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer transition-colors"
          >
            {preset}
          </button>
        ))}
      </div>
    </div>

    <div className="p-4 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex items-center justify-between gap-2 font-mono text-xs">
        <span className="text-[var(--accent)] font-semibold">cariWilayah(&apos;{wilayahQuery}&apos;)</span>
        <span className="text-[var(--text-muted)]">
          {wilayahResult.results.length} {isId ? 'hasil ditemukan' : 'results found'}
        </span>
      </div>

      {wilayahResult.results.length === 0 ? (
        <p className="font-mono text-xs text-[var(--text-muted)]">
          {isId ? 'Tidak ada wilayah yang cocok.' : 'No matching regions found.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
          {wilayahResult.results.map((item) => (
            <div
              key={`${item.tingkat}-${item.kode}`}
              className="p-2.5 rounded bg-[var(--surface-alt)] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="font-sans text-xs font-semibold text-[var(--text-primary)] truncate">
                  {item.nama}
                </p>
                <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase">
                  {item.tingkat}
                  {item.provinsiKode ? ` · Prov ${item.provinsiKode}` : ''}
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-[var(--accent)] px-2 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--border-subtle)] shrink-0">
                {item.kode}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

WilayahTabPanel.propTypes = {
  isId: PropTypes.bool.isRequired,
  wilayahQuery: PropTypes.string.isRequired,
  setWilayahQuery: PropTypes.func.isRequired,
  wilayahResult: PropTypes.shape({
    results: PropTypes.arrayOf(
      PropTypes.shape({
        tingkat: PropTypes.string,
        kode: PropTypes.string,
        nama: PropTypes.string,
        provinsiKode: PropTypes.string,
      })
    ).isRequired,
  }).isRequired,
};

export default WilayahTabPanel;
