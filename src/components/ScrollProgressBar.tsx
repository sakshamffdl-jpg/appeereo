import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Top viewport scroll progress bar.
 * Moves forward smoothly when scrolling down and backward when scrolling up.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] z-[70] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#FCA5A5] shadow-[0_0_10px_rgba(239, 68, 68,0.75)]"
        style={{ scaleX }}
      />
    </div>
  );
};
