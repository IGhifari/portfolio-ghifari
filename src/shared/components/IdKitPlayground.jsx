import { FiTerminal, FiAlertCircle } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { TABS } from './id-kit-playground/idKitTabs';
import { useIdKitPlayground } from './id-kit-playground/useIdKitPlayground';
import FormatTabPanel from './id-kit-playground/FormatTabPanel';
import NikTabPanel from './id-kit-playground/NikTabPanel';
import PhoneTabPanel from './id-kit-playground/PhoneTabPanel';
import LiburTabPanel from './id-kit-playground/LiburTabPanel';
import WilayahTabPanel from './id-kit-playground/WilayahTabPanel';

const IdKitPlayground = () => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const {
    activeTab,
    setActiveTab,
    currentTabMeta,
    handleTabKeyDown,
    numberInput,
    setNumberInput,
    rupiahTextInput,
    setRupiahTextInput,
    formatResult,
    nikInput,
    setNikInput,
    nikResult,
    phoneInput,
    setPhoneInput,
    phoneResult,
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
    wilayahQuery,
    setWilayahQuery,
    wilayahResult,
  } = useIdKitPlayground();

  return (
    <section
      id="playground"
      aria-labelledby="idkit-playground-heading"
      className="scroll-mt-24 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] overflow-hidden shadow-lg"
    >
      {/* Playground Header */}
      <div className="px-5 py-4 bg-[var(--surface-alt)] border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-semibold uppercase tracking-wider">
            <FiTerminal size={14} aria-hidden="true" />
            <span>{isId ? 'DEMO INTERAKTIF CLIENT-SIDE' : 'CLIENT-SIDE INTERACTIVE PLAYGROUND'}</span>
          </div>
          <h2
            id="idkit-playground-heading"
            className="font-grotesk font-bold text-lg sm:text-xl text-[var(--text-primary)]"
          >
            {isId ? 'Live Mini Playground — @ghifari29/id-kit' : 'Live Mini Playground — @ghifari29/id-kit'}
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--surface-muted)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-secondary)] self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>{isId ? '100% Offline di Browser' : '100% Offline in Browser'}</span>
        </span>
      </div>

      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label={isId ? 'Modul demo @ghifari29/id-kit' : '@ghifari29/id-kit demo modules'}
        className="px-4 sm:px-5 pt-3 border-b border-[var(--border-subtle)] flex items-center gap-1.5 overflow-x-auto bg-[var(--bg-primary)]/40"
      >
        {TABS.map((tab, index) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`idkit-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`idkit-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`cursor-target inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-t-md font-mono text-xs font-semibold whitespace-nowrap border border-b-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                isSelected
                  ? 'bg-[var(--surface-muted)] text-[var(--accent)] border-[var(--border)] relative -mb-px pb-[11px]'
                  : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-transparent'
              }`}
            >
              <Icon size={13} aria-hidden="true" />
              <span>{tab.label[language] || tab.label.en}</span>
            </button>
          );
        })}
      </div>

      {/* Active Import Strip */}
      <div className="px-5 py-2 bg-[var(--surface-alt)]/50 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
        <span>
          import {'{ ... }'} from <span className="text-[var(--accent)]">&apos;{currentTabMeta.subpath}&apos;</span>
        </span>
        <span>0 runtime deps</span>
      </div>

      {/* Tab Panel Body */}
      <div
        id={`idkit-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`idkit-tab-${activeTab}`}
        className="p-5 sm:p-6 space-y-5"
      >
        {/* 1. FORMAT TAB */}
        {activeTab === 'format' && (
          <FormatTabPanel
            isId={isId}
            numberInput={numberInput}
            setNumberInput={setNumberInput}
            rupiahTextInput={rupiahTextInput}
            setRupiahTextInput={setRupiahTextInput}
            formatResult={formatResult}
          />
        )}

        {/* 2. NIK TAB */}
        {activeTab === 'nik' && (
          <NikTabPanel
            isId={isId}
            nikInput={nikInput}
            setNikInput={setNikInput}
            nikResult={nikResult}
          />
        )}

        {/* 3. PHONE TAB */}
        {activeTab === 'phone' && (
          <PhoneTabPanel
            isId={isId}
            phoneInput={phoneInput}
            setPhoneInput={setPhoneInput}
            phoneResult={phoneResult}
          />
        )}

        {/* 4. LIBUR & HARI KERJA TAB */}
        {activeTab === 'libur' && (
          <LiburTabPanel
            isId={isId}
            checkDate={checkDate}
            setCheckDate={setCheckDate}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            sabtuKerja={sabtuKerja}
            setSabtuKerja={setSabtuKerja}
            sertakanCutiBersama={sertakanCutiBersama}
            setSertakanCutiBersama={setSertakanCutiBersama}
            liburResult={liburResult}
          />
        )}

        {/* 5. WILAYAH TAB */}
        {activeTab === 'wilayah' && (
          <WilayahTabPanel
            isId={isId}
            wilayahQuery={wilayahQuery}
            setWilayahQuery={setWilayahQuery}
            wilayahResult={wilayahResult}
          />
        )}

        {/* Fictional Data & Format-Only Disclaimer */}
        <div className="p-3.5 rounded-lg bg-[var(--surface-alt)] border-l-2 border-l-amber-500 border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
          <FiAlertCircle size={15} className="text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            {isId
              ? 'Catatan: Seluruh contoh di atas menggunakan data fiktif. Validasi bersifat format & offline berdasarkan struktur resmi — bukan verifikasi langsung ke Dukcapil, DJP, atau instansi pemerintah.'
              : 'Note: All examples above use fictional data. Validation is format-only & offline based on official patterns — not live verification against Dukcapil, DJP, or government registries.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default IdKitPlayground;
