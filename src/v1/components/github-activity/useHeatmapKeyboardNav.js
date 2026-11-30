import { useState, useEffect, useRef } from 'react';

export const useHeatmapKeyboardNav = (days, setHoveredDay) => {
  // Roving TabIndex for keyboard accessibility (CRIT-01)
  const gridCellsRef = useRef([]);
  const [focusedDayIndex, setFocusedDayIndex] = useState(() => (
    days?.length > 0 ? days.length - 1 : 0
  ));

  useEffect(() => {
    if (days?.length > 0) {
      setFocusedDayIndex((prev) => {
        if (prev < 0 || prev >= days.length) {
          return days.length - 1;
        }
        return prev;
      });
    }
  }, [days]);

  const handleCellKeyDown = (e, index) => {
    const total = days?.length || 0;
    if (total === 0) return;

    let targetIndex = null;

    switch (e.key) {
      case 'ArrowDown':
        // Down 1 day in the week column
        targetIndex = Math.min(total - 1, index + 1);
        break;
      case 'ArrowUp':
        // Up 1 day in the week column
        targetIndex = Math.max(0, index - 1);
        break;
      case 'ArrowRight':
        // Next week (+7 days)
        targetIndex = Math.min(total - 1, index + 7);
        break;
      case 'ArrowLeft':
        // Previous week (-7 days)
        targetIndex = Math.max(0, index - 7);
        break;
      case 'Home':
        targetIndex = 0;
        break;
      case 'End':
        targetIndex = total - 1;
        break;
      default:
        return;
    }

    if (targetIndex !== null && targetIndex !== index) {
      e.preventDefault();
      setFocusedDayIndex(targetIndex);
      const targetDay = days[targetIndex];
      setHoveredDay(targetDay);
      gridCellsRef.current[targetIndex]?.focus();
    }
  };

  return {
    gridCellsRef,
    focusedDayIndex,
    setFocusedDayIndex,
    handleCellKeyDown,
  };
};
