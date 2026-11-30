const EASE_CURVE = [0.16, 1, 0.3, 1];

export const getFadeMotion = (shouldReduceMotion, delay = 0) => {
  if (shouldReduceMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0 },
    };
  }
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: EASE_CURVE },
  };
};

export const resolveLocalizedValue = (val, language) => {
  if (!val) return '';
  if (typeof val === 'object') {
    return val[language] || val.id || val.en || '';
  }
  return val;
};
