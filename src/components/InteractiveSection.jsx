import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * InteractiveSection
 * Reusable wrapper that smoothly changes background and text colors
 * on hover (desktop) and touch (mobile), then reverts on leave/end.
 *
 * Theme:
 * - Default background: #f7f4ef
 * - Hover background:   #d8b58a (warm wood tone)
 * - Default text:       #2b2b2b
 * - Hover text:         #4a2e1f
 *
 * Usage:
 *   <InteractiveSection className="features">
 *     <YourContent />
 *   </InteractiveSection>
 */
function InteractiveSection({ children, className = '', style }) {
  // Track whether the section is currently "active" (hovered / touched)
  const [isActive, setIsActive] = useState(false);

  // Pointer events cover mouse + modern touch/pen; we also add touch events
  // explicitly for broader mobile support.
  const handlePointerEnter = () => setIsActive(true);
  const handlePointerLeave = () => setIsActive(false);
  const handleTouchStart = () => setIsActive(true);
  const handleTouchEnd = () => setIsActive(false);

  // Framer Motion variants define the color states and transition.
  const variants = {
    inactive: {
      backgroundColor: '#f7f4ef',
      color: '#2b2b2b',
    },
    active: {
      backgroundColor: '#d8b58a',
      color: '#4a2e1f',
    },
  };

  return (
    <motion.section
      className={className}
      style={style}
      // Start in the inactive palette; animate only on interaction.
      initial="inactive"
      animate={isActive ? 'active' : 'inactive'}
      variants={variants}
      transition={{
        duration: 0.35,
        ease: [0.22, 0.61, 0.36, 1],
      }}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {children}
    </motion.section>
  );
}

export default InteractiveSection;


