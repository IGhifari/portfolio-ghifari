import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

const PILL_EASE = [0.22, 1, 0.36, 1];

/**
 * Shared spring-tracked "VIEW PROJECT ↗" cursor pill for Portfolio V2 project cards.
 * Renders in `document.body` via portal so ancestor scale transforms or overflow clipping
 * never offset or clip the cursor badge.
 */
export default function ProjectCursorPill({
  isHovered,
  pillX,
  pillY,
  label,
  shouldReduceMotion = false,
}) {
  if (shouldReduceMotion || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isHovered && (
        <motion.div
          className="v2-view-project-pill hidden lg:inline-flex"
          style={{
            x: pillX,
            y: pillY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.26, ease: PILL_EASE }}
          aria-hidden="true"
        >
          <span>{label}</span>
          <FiArrowUpRight size={16} strokeWidth={2.25} />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

ProjectCursorPill.propTypes = {
  isHovered: PropTypes.bool.isRequired,
  pillX: PropTypes.object.isRequired,
  pillY: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  shouldReduceMotion: PropTypes.bool,
};
