import { motion } from 'framer-motion';

/**
 * AntigravitySection
 * A lightweight wrapper that lifts content from bottom-to-top with a soft, floating feel.
 * Usage:
 *   <AntigravitySection>
 *     <YourContent />
 *   </AntigravitySection>
 *
 * Props:
 * - distance: how far to start below (px)
 * - duration: animation duration (s)
 * - delay: optional initial delay (s)
 * - className: optional class passthrough for layout/styling
 */
function AntigravitySection({
  children,
  distance = 28,
  duration = 0.7,
  delay = 0,
  className = '',
}) {
  return (
    <motion.section
      className={className}
      initial={{ y: distance, opacity: 0 }}
      whileInView={{
        y: [distance, -6, 0],
        opacity: 1,
      }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 0.61, 0.36, 1], // smooth curve for floaty feel
      }}
    >
      {children}
    </motion.section>
  );
}

export default AntigravitySection;

