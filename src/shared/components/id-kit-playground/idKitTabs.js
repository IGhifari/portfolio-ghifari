import {
  FiDollarSign,
  FiUserCheck,
  FiPhone,
  FiCalendar,
  FiMapPin,
} from 'react-icons/fi';

export const TABS = [
  {
    id: 'format',
    icon: FiDollarSign,
    label: { id: 'Rupiah & Terbilang', en: 'Rupiah & Terbilang' },
    subpath: '@ghifari29/id-kit/format',
  },
  {
    id: 'nik',
    icon: FiUserCheck,
    label: { id: 'NIK & Masking', en: 'NIK & Masking' },
    subpath: '@ghifari29/id-kit/nik · /mask',
  },
  {
    id: 'phone',
    icon: FiPhone,
    label: { id: 'HP & Operator', en: 'Phone & Carrier' },
    subpath: '@ghifari29/id-kit/phone',
  },
  {
    id: 'libur',
    icon: FiCalendar,
    label: { id: 'Libur & Hari Kerja', en: 'Holidays & Workdays' },
    subpath: '@ghifari29/id-kit/libur',
  },
  {
    id: 'wilayah',
    icon: FiMapPin,
    label: { id: 'Cari Wilayah', en: 'Region Search' },
    subpath: '@ghifari29/id-kit/wilayah',
  },
];
