import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'motion/react';

interface JellyPanelProps {
  accent?: string;
  className?: string;
  staggerIndex?: number;
  animateOnScroll?: boolean;
  isSelected?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onPointerDown?: () => void;
  children: ReactNode;
}

export function JellyPanel({
  accent = '#a78bfa',
  className = '',
  staggerIndex = 0,
  animateOnScroll = true,
  isSelected = false,
  onClick,
  onMouseEnter,
  onPointerDown,
  children,
}: JellyPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const panelStyle = {
    '--accent': accent,
    ...(isSelected
      ? {
          borderColor: `color-mix(in srgb, ${accent} 45%, rgba(255, 255, 255, 0.2))`,
          boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 -1px 0 rgba(0, 0, 0, 0.38), 0 18px 42px -18px rgba(0, 0, 0, 0.72), 0 0 28px -10px color-mix(in srgb, ${accent} 34%, transparent)`,
        }
      : {}),
  } as CSSProperties;

  const surface = (
    <div
      ref={panelRef}
      style={panelStyle}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onPointerDown={onPointerDown}
      className={`jelly-panel group h-full ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <span className="jelly-border-glow" aria-hidden="true" />
      <span className="jelly-spotlight" aria-hidden="true" />
      <div className="relative z-10 flex-1 flex flex-col justify-between h-full">
        {children}
      </div>
    </div>
  );

  if (!animateOnScroll) {
    return surface;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: staggerIndex * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      {surface}
    </motion.div>
  );
}
