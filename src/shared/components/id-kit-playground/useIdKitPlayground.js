import { useState, useMemo, useEffect } from 'react';
import {
  evaluateFormatSample,
  evaluateNikSample,
  evaluatePhoneSample,
  evaluateLiburSample,
  evaluateWilayahSample,
} from '../../../utils/idKitPlaygroundHelpers';
import { TABS } from './idKitTabs';

export const useIdKitPlayground = () => {
  const [activeTab, setActiveTab] = useState('format');

  // Ensure deep links to /study-case/id-kit#playground scroll accurately after lazy mount
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#playground') {
      const el = document.getElementById('playground');
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }
  }, []);

  // Tab 1: Format state
  const [numberInput, setNumberInput] = useState('1250000');
  const [rupiahTextInput, setRupiahTextInput] = useState('Rp1.250.000,-');

  // Tab 2: NIK state
  const [nikInput, setNikInput] = useState('3171011505900001');

  // Tab 3: Phone state
  const [phoneInput, setPhoneInput] = useState('0812-3456-789');

  // Tab 4: Libur & Hari Kerja state
  const [checkDate, setCheckDate] = useState('2026-08-17');
  const [startDate, setStartDate] = useState('2026-08-14');
  const [endDate, setEndDate] = useState('2026-08-18');
  const [sabtuKerja, setSabtuKerja] = useState(false);
  const [sertakanCutiBersama, setSertakanCutiBersama] = useState(true);

  // Tab 5: Wilayah state
  const [wilayahQuery, setWilayahQuery] = useState('sorong');

  const formatResult = useMemo(
    () => evaluateFormatSample(numberInput, rupiahTextInput),
    [numberInput, rupiahTextInput]
  );
  const nikResult = useMemo(() => evaluateNikSample(nikInput), [nikInput]);
  const phoneResult = useMemo(() => evaluatePhoneSample(phoneInput), [phoneInput]);
  const liburResult = useMemo(
    () =>
      evaluateLiburSample(startDate, endDate, checkDate, {
        sabtuKerja,
        sertakanCutiBersama,
      }),
    [startDate, endDate, checkDate, sabtuKerja, sertakanCutiBersama]
  );
  const wilayahResult = useMemo(() => evaluateWilayahSample(wilayahQuery, 20), [wilayahQuery]);

  const currentTabMeta = TABS.find((tab) => tab.id === activeTab) || TABS[0];

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTab(TABS[nextIndex].id);
      const btn = document.getElementById(`idkit-tab-${TABS[nextIndex].id}`);
      btn?.focus();
    }
  };

  return {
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
  };
};
