import { useCallback, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

const SPRING_CONFIG = { stiffness: 420, damping: 32, mass: 0.35 };

/**
 * Tracks viewport pointer coordinates with spring smoothing for Portfolio V2 project cursor pills.
 */
export function useProjectCursorPill(shouldReduceMotion = false) {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const pillX = useSpring(mouseX, SPRING_CONFIG);
  const pillY = useSpring(mouseY, SPRING_CONFIG);

  const onMouseEnter = useCallback(
    (e) => {
      if (shouldReduceMotion) return;
      mouseX.jump(e.clientX);
      mouseY.jump(e.clientY);
      pillX.jump(e.clientX);
      pillY.jump(e.clientY);
      setIsHovered(true);
    },
    [mouseX, mouseY, pillX, pillY, shouldReduceMotion]
  );

  const onMouseMove = useCallback(
    (e) => {
      if (shouldReduceMotion) return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    },
    [mouseX, mouseY, shouldReduceMotion]
  );

  const onMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  return {
    isHovered,
    pillX,
    pillY,
    cursorHandlers: {
      onMouseEnter,
      onMouseMove,
      onMouseLeave,
    },
  };
}
