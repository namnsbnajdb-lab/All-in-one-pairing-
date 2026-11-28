import { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PAIRING_STEPS, PORTAL_LINKS } from './data/hubData';
import { PrismAvatar } from './components/PrismAvatar';
import { PortalCard } from './components/PortalCard';
import { PortalGuide } from './components/PortalGuide';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionDivider } from './components/SectionDivider';

export default function App() {
  const [hubCopied, setHubCopied] = useState(false);

  const handleCopyHub = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const el = document.createElement('textarea');
      el.value = window.location.href;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setHubCopied(true);
    window.setTimeout(() => setHubCopied(false), 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-dvh flex flex-col">
        {/* Top Scroll Depth Progress Bar */}
        <ScrollProgressBar />

        {/* Atmospheric Layered Background */}
        <div className="aurora-canvas" aria-hidden="true">
          <div className="aurora-beam" />
          <div className="aurora-orb aurora-orb-pink" />
          <div className="aurora-orb aurora-orb-violet" />
          <div className="aurora-orb aurora-orb-cyan" />
        </div>
        <div className="hairline-grid" aria-hidden="true" />

        {/* Top Bar Contract: 3 Zones (Brand — 4 Single-line Nav Links — 1 Primary Action) */}
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#07050f]/70 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
            <a
              href="#top"
              className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
            >
              GOJOxKAGUYA
            </a>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-white/65">
              <a
                href="#portals"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Pairing
              </a>
              <a
                href="#guide"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                How It Works
              </a>
              <a
                href="#modes"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Portal Guide
              </a>
              <a
                href="https://gojo-xkaguya-commands-center.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Commands
              </a>
            </nav>

            <div className="flex items-center shrink-0">
              <a
                href="https://gojoxkaguya-pairing.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-prism px-4 py-2 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Open Pair Hub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main id="top" className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-16 lg:py-20 space-y-20 lg:space-y-24">
          {/* Hero Split: Focal Identity (Left) + Liquid-Glass Quick Links (Right) */}
          <section
            id="portals"
            aria-labelledby="hero-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left Column: Focal Identity */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <PrismAvatar />

              <div className="mt-7 flex items-center gap-2 text-xs font-medium text-white/55">
                <span>WhatsApp MD Ecosystem</span>
                <span aria-hidden="true">·</span>
                <span>Multi-Device Pairing</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-3 text-[clamp(2.35rem,4.5vw,3.6rem)] font-extrabold tracking-tight leading-[1.04] bg-gradient-to-b from-white via-white to-[#cbb8ff] bg-clip-text text-transparent"
              >
                GOJOxKAGUYA
              </h1>

              <p className="mt-4 max-w-md text-base leading-relaxed text-white/65">
                WhatsApp bot pairing hub — fast, secure, and beautifully simple. Connect your device, track updates, and browse commands from one portal.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href="https://gojoxkaguya-pairing.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-prism px-6 py-3 rounded-2xl text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Start Pairing</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyHub}
                  className="glass-surface px-5 py-3 rounded-2xl text-sm font-medium text-white/80 hover:text-white hover:border-white/25 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {hubCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#22c55e]" aria-hidden="true" />
                      <span>Hub Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-white/60" aria-hidden="true" />
                      <span>Copy Hub Link</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Right Column: Tactile Jelly-Glass Quick Links */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-sm font-semibold tracking-tight text-white/70 whitespace-nowrap">
                  Quick Links
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {PORTAL_LINKS.map((item, idx) => (
                  <PortalCard key={item.id} item={item} index={idx} />
                ))}
              </div>
            </div>
          </section>

          <SectionDivider variant="rose" />

          {/* Section 2: Pairing Workflow (Architectural Editorial Rail) */}
          <section id="guide" aria-labelledby="guide-heading">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-white/50">Setup Guide</p>
                <h2 id="guide-heading" className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Pair your device in three steps
                </h2>
              </div>
              <p className="text-sm text-white/55 max-w-sm">
                Works directly inside WhatsApp Linked Devices without scanning a secondary QR screen.
              </p>
            </div>

            <div className="glass-surface rounded-3xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
              {PAIRING_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <span
                      className="font-mono-code text-sm font-semibold"
                      style={{ color: step.accent }}
                    >
                      {step.number}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <SectionDivider variant="cyan" />

          {/* Section 3: Interactive Portal Guide Cards + Pair Code Prep */}
          <PortalGuide />
        </main>

        {/* Quiet Footer */}
        <footer className="relative z-10 border-t border-white/[0.08] py-8 mt-8">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="text-xs text-white/45 font-medium">
                Powered by
              </p>
              <p className="mt-1 font-display text-base font-bold bg-gradient-to-r from-[#ff5fb5] via-[#a78bfa] to-[#22d3ee] bg-clip-text text-transparent">
                GOJOxKAGUYA MD
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-white/50">
              {PORTAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
