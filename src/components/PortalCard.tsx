import { useEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, LayoutGrid, Link2, Megaphone, Terminal } from 'lucide-react';
import type { PortalLink } from '../data/hubData';
import { playGlassConfirm, playGlassThud, playGlassTick } from '../utils/sound';

interface PortalCardProps {
  item: PortalLink;
  index: number;
}

const ICONS = {
  link: Link2,
  grid: LayoutGrid,
  megaphone: Megaphone,
  terminal: Terminal,
} as const;

export function PortalCard({ item, index }: PortalCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);
  const Icon = ICONS[item.icon];

  useEffect(() => {
    const el = cardRef.current;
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

  const handleCopy = async (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    playGlassConfirm();
    try {
      await navigator.clipboard.writeText(item.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const input = document.createElement('input');
      input.value = item.url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const cardStyle = {
    '--accent': item.accent,
  } as CSSProperties;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.08 + index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <a
        ref={cardRef}
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => playGlassTick()}
        onPointerDown={() => playGlassThud()}
        style={cardStyle}
        className="jelly-card group p-4 sm:p-5 focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <span className="jelly-border-glow" aria-hidden="true" />
        <span className="jelly-spotlight" aria-hidden="true" />

        <div className="relative z-10 flex items-center gap-3.5 sm:gap-4">
          <div className="jelly-icon">
            <Icon className="w-5 h-5" strokeWidth={2.1} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs text-white/45 mb-0.5">
              <span>{item.category}</span>
            </div>
            <h3 className="text-[15.5px] sm:text-base font-semibold tracking-tight text-white truncate">
              {item.title}
            </h3>
            <p className="font-mono-code text-[12px] text-white/50 truncate mt-0.5">
              {item.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${item.title} URL`}
              title={copied ? 'Copied URL' : 'Copy URL'}
              className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-white/45 hover:text-white hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[#22c55e]" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <span className="jelly-arrow" aria-hidden="true">
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
            </span>
          </div>
        </div>
      </a>
    </motion.div>
  );
}
