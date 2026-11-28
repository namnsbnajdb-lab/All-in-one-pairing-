import { useId } from 'react';
import { motion } from 'motion/react';

interface SectionDividerProps {
  variant?: 'rose' | 'cyan';
}

export function SectionDivider({ variant = 'rose' }: SectionDividerProps) {
  const uid = useId().replace(/:/g, '');
  const baseGradId = `divider-base-${uid}`;
  const pulseGradId = `divider-pulse-${uid}`;

  const primary = variant === 'rose' ? '#ff5fb5' : '#22d3ee';
  const secondary = '#a78bfa';
  const tertiary = variant === 'rose' ? '#22d3ee' : '#ff5fb5';

  return (
    <div
      aria-hidden="true"
      className="relative w-full py-2 flex items-center justify-center overflow-hidden select-none"
    >
      {/* Soft atmospheric horizontal glow */}
      <div
        className="absolute inset-x-[12%] h-6 rounded-full blur-2xl opacity-30 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${primary} 30%, ${secondary} 50%, ${tertiary} 70%, transparent 100%)`,
        }}
      />

      {/* Layered animated SVG wave */}
      <svg
        viewBox="0 0 1200 44"
        fill="none"
        preserveAspectRatio="none"
        className="relative w-full h-9 sm:h-11"
      >
        <defs>
          <linearGradient id={baseGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={primary} stopOpacity="0" />
            <stop offset="22%" stopColor={primary} stopOpacity="0.28" />
            <stop offset="50%" stopColor={secondary} stopOpacity="0.48" />
            <stop offset="78%" stopColor={tertiary} stopOpacity="0.28" />
            <stop offset="100%" stopColor={tertiary} stopOpacity="0" />
          </linearGradient>

          <linearGradient id={pulseGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={primary} stopOpacity="0" />
            <stop offset="35%" stopColor={primary} stopOpacity="0.85" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="65%" stopColor={tertiary} stopOpacity="0.85" />
            <stop offset="100%" stopColor={tertiary} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle baseline wave */}
        <path
          d="M0 22 C 180 4, 340 40, 600 22 C 860 4, 1020 40, 1200 22"
          stroke={`url(#${baseGradId})`}
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Flowing luminous energy crest */}
        <motion.path
          d="M0 22 C 180 4, 340 40, 600 22 C 860 4, 1020 40, 1200 22"
          stroke={`url(#${pulseGradId})`}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray="210 990"
          initial={{ strokeDashoffset: 1200 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </svg>

      {/* Center prism anchor node */}
      <div
        className="absolute w-2 h-2 rotate-45 rounded-[2px] border border-white/60 shadow-[0_0_12px_rgba(167,139,250,0.85)]"
        style={{
          background: `linear-gradient(135deg, ${primary}, ${tertiary})`,
        }}
      />
    </div>
  );
}
