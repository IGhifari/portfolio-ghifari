import { idBase } from './id.js';
import { idV2 } from './idV2.js';
import { enBase } from './en.js';
import { enV2 } from './enV2.js';

export const translations = {
  id: {
    ...idBase,
    v2: idV2,
  },
  en: {
    ...enBase,
    v2: enV2,
  },
};
