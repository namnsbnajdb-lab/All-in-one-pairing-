import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] pointer-events-none bg-white/[0.04]"
    >
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          background: 'linear-gradient(90deg, #ff5fb5 0%, #a78bfa 50%, #22d3ee 100%)',
          boxShadow:
            '0 0 12px rgba(255, 95, 181, 0.65), 0 0 22px rgba(34, 211, 238, 0.45)',
        }}
        className="h-full w-full will-change-transform"
      />
    </div>
  );
}
