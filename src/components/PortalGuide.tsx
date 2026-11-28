import { useMemo, useState } from 'react';
import { motion, type Variants } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  LayoutGrid,
  Link2,
  Smartphone,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PAIRING_MODES, type PairingMode } from '../data/hubData';
import { JellyPanel } from './JellyPanel';
import {
  isSoundEnabled,
  playGlassConfirm,
  playGlassThud,
  playGlassTick,
  setSoundEnabled,
} from '../utils/sound';

const MODE_ICONS: Record<PairingMode['id'], typeof Link2> = {
  standard: Link2,
  mini: LayoutGrid,
  commands: Terminal,
};

const MODE_DESCRIPTORS: Record<PairingMode['id'], string> = {
  standard: 'Primary Session · Multi-Device',
  mini: 'Quick Link · Mobile Optimized',
  commands: 'Reference · Prefix & Modules',
};

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

interface PortalGuideCardProps {
  mode: PairingMode;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

function PortalGuideCard({ mode, index, isSelected, onSelect }: PortalGuideCardProps) {
  const Icon = MODE_ICONS[mode.id];

  return (
    <motion.div variants={cardVariants} className="h-full">
      <JellyPanel
        accent={mode.accent}
        animateOnScroll={false}
        isSelected={isSelected}
        onMouseEnter={() => playGlassTick()}
        onPointerDown={() => playGlassThud()}
        onClick={onSelect}
        className="p-6 sm:p-7"
      >
        <div>
          {/* Consistent Jelly Icon Cushion + Editorial Step Index */}
          <div className="flex items-center justify-between gap-3">
            <div className="jelly-icon">
              <Icon className="w-5 h-5" strokeWidth={2.1} aria-hidden="true" />
            </div>

            <span className="font-mono-code text-xs font-medium text-white/40">
              0{index + 1}
            </span>
          </div>

          {/* Descriptive Unboxed Label */}
          <p className="mt-5 text-xs font-medium text-white/50">
            {MODE_DESCRIPTORS[mode.id]}
          </p>
          <h3 className="mt-1 text-lg font-bold tracking-tight text-white">
            {mode.heading}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/60">
            {mode.summary}
          </p>

          {/* Scannable Highlights */}
          <ul className="mt-5 space-y-2.5 text-sm text-white/75">
            {mode.highlights.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: mode.accent }}
                  aria-hidden="true"
                />
                <span className="leading-snug">{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cohesive Footer with Domain & Jelly Arrow Action */}
        <div className="mt-7 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-3">
          <span className="font-mono-code text-[11.5px] text-white/45 truncate">
            {mode.targetUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
          </span>
          <a
            href={mode.targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onPointerDown={(e) => {
              e.stopPropagation();
              playGlassThud();
            }}
            onClick={(e) => e.stopPropagation()}
            className="min-h-[38px] pl-3.5 pr-1.5 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/12 text-xs font-semibold text-white inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span>{mode.label}</span>
            <span className="jelly-arrow !w-7 !h-7" aria-hidden="true">
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.2} />
            </span>
          </a>
        </div>
      </JellyPanel>
    </motion.div>
  );
}

export function PortalGuide() {
  const [selectedId, setSelectedId] = useState<PairingMode['id']>('standard');
  const [rawPhone, setRawPhone] = useState('');
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [audioOn, setAudioOn] = useState<boolean>(() => isSoundEnabled());

  const sanitizedPhone = useMemo(() => rawPhone.replace(/\D/g, ''), [rawPhone]);
  const phoneReady = sanitizedPhone.length >= 7 && sanitizedPhone.length <= 15;

  const selectedMode = useMemo(
    () => PAIRING_MODES.find((m) => m.id === selectedId) ?? PAIRING_MODES[0],
    [selectedId]
  );

  const handleToggleSound = () => {
    const next = !audioOn;
    setSoundEnabled(next);
    setAudioOn(next);
    if (next) {
      playGlassTick(true);
    }
  };

  const handleCopySanitizedPhone = async () => {
    if (!phoneReady) return;
    playGlassConfirm();
    try {
      await navigator.clipboard.writeText(sanitizedPhone);
    } catch {
      const el = document.createElement('textarea');
      el.value = sanitizedPhone;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setPhoneCopied(true);
    window.setTimeout(() => setPhoneCopied(false), 1800);
  };

  return (
    <section id="modes" aria-labelledby="modes-heading" className="space-y-8">
      {/* Section Header + Mode Selector & Sound Control */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <p className="text-xs font-medium text-white/50">Portal Guide</p>
          <h2 id="modes-heading" className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Choose the right portal for your setup
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          <div
            role="tablist"
            aria-label="Highlight pairing portal"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]"
          >
            {PAIRING_MODES.map((mode) => {
              const active = mode.id === selectedId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onPointerDown={() => playGlassThud()}
                  onClick={() => setSelectedId(mode.id)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                    active
                      ? 'bg-white text-[#08060f] font-semibold shadow-sm'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={audioOn ? 'Mute tactile sound effects' : 'Enable tactile sound effects'}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-white/70 hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {audioOn ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#22d3ee]" aria-hidden="true" />
                <span>Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-white/45" aria-hidden="true" />
                <span>Muted</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Staggered 3-Card Portal Guide Grid with staggerChildren */}
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch"
      >
        {PAIRING_MODES.map((mode, idx) => (
          <PortalGuideCard
            key={mode.id}
            mode={mode}
            index={idx}
            isSelected={mode.id === selectedId}
            onSelect={() => setSelectedId(mode.id)}
          />
        ))}
      </motion.div>

      {/* Integrated Pair Code Prep Utility Bar using consistent jelly-panel + jelly-icon */}
      <JellyPanel
        accent={phoneReady ? '#22c55e' : selectedMode.accent}
        staggerIndex={1}
        onMouseEnter={() => playGlassTick()}
        className="p-6 sm:p-7"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex items-start gap-4">
            <div className="jelly-icon mt-0.5">
              <Smartphone className="w-5 h-5" strokeWidth={2.1} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-white/50">
                Pair Code Prep · Country-Code Formatter
              </p>
              <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-white">
                Format your WhatsApp number
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                Strip spaces, dashes, and plus signs into clean digits before launching {selectedMode.label}.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <label htmlFor="phone-prep-input" className="block text-xs font-medium text-white/60 mb-1.5">
              Phone number with country code
            </label>
            <input
              id="phone-prep-input"
              type="tel"
              inputMode="tel"
              value={rawPhone}
              onChange={(e) => setRawPhone(e.target.value)}
              placeholder="e.g. +1 (555) 234-5678"
              className="w-full h-11 px-4 rounded-xl bg-black/40 border border-white/12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#ff5fb5]/60 focus:ring-2 focus:ring-[#ff5fb5]/25 transition-colors font-mono-code"
            />
          </div>

          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4 pt-2 lg:pt-5">
            <div className="min-w-0 lg:text-right">
              <p className="text-xs text-white/45">
                {rawPhone.length === 0
                  ? '7–15 digits'
                  : phoneReady
                    ? `${sanitizedPhone.length} digits ready`
                    : `${sanitizedPhone.length} / 7–15 digits`}
              </p>
              <p className="font-mono-code text-sm font-medium text-white truncate mt-0.5">
                {sanitizedPhone || 'Waiting for input'}
              </p>
            </div>

            <button
              type="button"
              disabled={!phoneReady}
              onPointerDown={() => {
                if (phoneReady) playGlassThud();
              }}
              onClick={handleCopySanitizedPhone}
              className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all disabled:opacity-35 disabled:cursor-not-allowed bg-white text-[#08060f] hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-[0_4px_16px_rgba(255,255,255,0.16)]"
            >
              {phoneCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16a34a]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Digits</span>
                </>
              )}
            </button>
          </div>
        </div>
      </JellyPanel>
    </section>
  );
}
