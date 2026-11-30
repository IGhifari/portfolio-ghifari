import PropTypes from 'prop-types';
import OutputCard from './OutputCard';

const LiburTabPanel = ({
  isId,
  checkDate,
  setCheckDate,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  sabtuKerja,
  setSabtuKerja,
  sertakanCutiBersama,
  setSertakanCutiBersama,
  liburResult,
}) => (
  <div className="space-y-5">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="space-y-1.5">
        <label
          htmlFor="idkit-check-date"
          className="block font-mono text-xs text-[var(--text-secondary)] font-semibold"
        >
          {isId ? 'Cek Tanggal (cekLibur)' : 'Check Date (cekLibur)'}
        </label>
        <input
          id="idkit-check-date"
          type="text"
          value={checkDate}
          onChange={(e) => setCheckDate(e.target.value)}
          className="w-full px-3.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] focus:border-[var(--accent)] font-mono text-sm text-[var(--text-primary)] outline-none transition-colors"
          placeholder="2026-08-17"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="idkit-start-date"
          className="block font-mono text-xs text-[var(--text-secondary)] font-semibold"
        >
          {isId ? 'Mulai (hitungHariKerja)' : 'Start (hitungHariKerja)'}
        </label>
        <input
          id="idkit-start-date"
          type="text"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full px-3.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] focus:border-[var(--accent)] font-mono text-sm text-[var(--text-primary)] outline-none transition-colors"
          placeholder="2026-08-14"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="idkit-end-date"
          className="block font-mono text-xs text-[var(--text-secondary)] font-semibold"
        >
          {isId ? 'Selesai (hitungHariKerja)' : 'End (hitungHariKerja)'}
        </label>
        <input
          id="idkit-end-date"
          type="text"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="w-full px-3.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] focus:border-[var(--accent)] font-mono text-sm text-[var(--text-primary)] outline-none transition-colors"
          placeholder="2026-08-18"
        />
      </div>
    </div>

    {/* Options toggles */}
    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={sabtuKerja}
          onChange={(e) => setSabtuKerja(e.target.checked)}
          className="accent-[var(--accent)]"
        />
        <span>sabtuKerja: {String(sabtuKerja)}</span>
      </label>

      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={sertakanCutiBersama}
          onChange={(e) => setSertakanCutiBersama(e.target.checked)}
          className="accent-[var(--accent)]"
        />
        <span>sertakanCutiBersama: {String(sertakanCutiBersama)}</span>
      </label>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <OutputCard
        label={`cekLibur('${checkDate}')`}
        value={JSON.stringify(liburResult.liburResult, null, 2)}
        error={liburResult.liburError}
        isCode
        badge={liburResult.liburResult?.status || 'error'}
        badgeOk={
          liburResult.liburResult?.status === 'libur-nasional' ||
          liburResult.liburResult?.status === 'cuti-bersama'
        }
      />
      <OutputCard
        label={`hitungHariKerja('${startDate}', '${endDate}')`}
        value={JSON.stringify(liburResult.hariKerjaResult, null, 2)}
        error={liburResult.hariKerjaError}
        isCode
        badge={
          liburResult.hariKerjaResult?.valid
            ? `${liburResult.hariKerjaResult.hariKerja} / ${liburResult.hariKerjaResult.totalHari} ${isId ? 'hari' : 'days'}`
            : 'invalid'
        }
        badgeOk={Boolean(liburResult.hariKerjaResult?.valid)}
      />
    </div>
  </div>
);

LiburTabPanel.propTypes = {
  isId: PropTypes.bool.isRequired,
  checkDate: PropTypes.string.isRequired,
  setCheckDate: PropTypes.func.isRequired,
  startDate: PropTypes.string.isRequired,
  setStartDate: PropTypes.func.isRequired,
  endDate: PropTypes.string.isRequired,
  setEndDate: PropTypes.func.isRequired,
  sabtuKerja: PropTypes.bool.isRequired,
  setSabtuKerja: PropTypes.func.isRequired,
  sertakanCutiBersama: PropTypes.bool.isRequired,
  setSertakanCutiBersama: PropTypes.func.isRequired,
  liburResult: PropTypes.shape({
    liburResult: PropTypes.shape({
      status: PropTypes.string,
    }),
    liburError: PropTypes.string,
    hariKerjaResult: PropTypes.shape({
      valid: PropTypes.bool,
      hariKerja: PropTypes.number,
      totalHari: PropTypes.number,
    }),
    hariKerjaError: PropTypes.string,
  }).isRequired,
};

export default LiburTabPanel;
