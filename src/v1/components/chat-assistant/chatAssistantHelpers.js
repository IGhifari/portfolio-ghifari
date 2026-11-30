export const MAX_INPUT_CHARS = 500;
export const MAX_HISTORY_TURNS = 6;

export const SECTION_FALLBACK_MAP = {
  '#skills': '#stack',
  '#academic': '#education',
  '#contact2': '#contact',
};

export const buildPriorHistory = (messages, isRetry = false) => {
  // Build history strictly from valid completed prior turns (user -> assistant pairs)
  const cleanMessages = messages.filter(
    (m) =>
      !m.isError &&
      (m.role === 'user' || m.role === 'assistant') &&
      typeof m.content === 'string' &&
      m.content.trim().length > 0
  );

  // If retrying, discard the failed trailing user message from history since it is being resent as active message
  const eligibleMessages =
    isRetry && cleanMessages.length > 0 && cleanMessages[cleanMessages.length - 1].role === 'user'
      ? cleanMessages.slice(0, -1)
      : cleanMessages;

  const validPairs = [];
  for (let i = 0; i < eligibleMessages.length - 1; i += 2) {
    if (eligibleMessages[i]?.role === 'user' && eligibleMessages[i + 1]?.role === 'assistant') {
      validPairs.push(
        { role: 'user', content: eligibleMessages[i].content.trim().slice(0, MAX_INPUT_CHARS) },
        { role: 'assistant', content: eligibleMessages[i + 1].content.trim().slice(0, MAX_INPUT_CHARS) }
      );
    }
  }
  return validPairs.slice(-MAX_HISTORY_TURNS);
};

export const navigateToPortfolioSection = (sectionId, onMobileClose) => {
  if (!sectionId || typeof sectionId !== 'string') return;

  // Trigger lazy DeferredSection mount if not yet rendered
  window.dispatchEvent(new Event('hashchange'));
  window.dispatchEvent(new Event('scroll'));

  const normalizedHash = sectionId.startsWith('#') ? sectionId : `#${sectionId}`;
  const fallbackHash = SECTION_FALLBACK_MAP[normalizedHash] || normalizedHash;

  setTimeout(() => {
    const targetEl =
      document.querySelector(normalizedHash) ||
      document.querySelector(fallbackHash);

    if (targetEl) {
      const yOffset = -72;
      const y =
        targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }

    if (window.innerWidth < 640) {
      onMobileClose();
    }
  }, 60);
};
