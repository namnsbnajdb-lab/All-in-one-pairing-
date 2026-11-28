export interface PortalLink {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  accent: string;
  category: string;
  icon: 'link' | 'grid' | 'megaphone' | 'terminal';
}

export interface PairingMode {
  id: 'standard' | 'mini' | 'commands';
  label: string;
  heading: string;
  summary: string;
  targetUrl: string;
  ctaLabel: string;
  accent: string;
  highlights: string[];
}

export interface PairingStep {
  number: string;
  title: string;
  description: string;
  accent: string;
}

export const BOT_GIF_URL = 'https://i.postimg.cc/qRDKPYTm/temp.gif';
export const FALLBACK_AVATAR_URL = '/src/assets/images/gojo_kaguya_avatar_1795831077648.jpg';

export const PORTAL_LINKS: PortalLink[] = [
  {
    id: 'pairing',
    title: 'Pairing Website',
    subtitle: 'gojoxkaguya-pairing.vercel.app',
    url: 'https://gojoxkaguya-pairing.vercel.app/',
    accent: '#ff5fb5',
    category: 'Primary Session',
    icon: 'link',
  },
  {
    id: 'mini',
    title: 'Mini Pairing',
    subtitle: 'gojoxkaguya-mini.vercel.app',
    url: 'https://gojoxkaguya-mini.vercel.app/',
    accent: '#22d3ee',
    category: 'Lightweight Link',
    icon: 'grid',
  },
  {
    id: 'channel',
    title: 'WhatsApp Channel',
    subtitle: 'Updates, releases & support',
    url: 'https://whatsapp.com/channel/0029VbD12tM4tRrsZRGbyF3p',
    accent: '#22c55e',
    category: 'Official Feed',
    icon: 'megaphone',
  },
  {
    id: 'commands',
    title: 'Command Center',
    subtitle: 'gojo-xkaguya-commands-center.vercel.app',
    url: 'https://gojo-xkaguya-commands-center.vercel.app/',
    accent: '#f59e0b',
    category: 'Documentation',
    icon: 'terminal',
  },
];

export const PAIRING_STEPS: PairingStep[] = [
  {
    number: '01.',
    title: 'Choose Your Portal',
    description:
      'Launch the primary Pairing Website for a full multi-device session, or pick Mini Pairing for fast lightweight linking.',
    accent: '#ff5fb5',
  },
  {
    number: '02.',
    title: 'Generate Pair Code',
    description:
      'Enter your WhatsApp number including country code without symbols to receive an 8-character pairing code.',
    accent: '#a78bfa',
  },
  {
    number: '03.',
    title: 'Link in WhatsApp',
    description:
      'Open WhatsApp Linked Devices, tap Link with phone number instead, and confirm the pairing code.',
    accent: '#22d3ee',
  },
];

export const PAIRING_MODES: PairingMode[] = [
  {
    id: 'standard',
    label: 'Standard Pairing',
    heading: 'Full Multi-Device Bot Session',
    summary:
      'Recommended when you want full session credentials and persistent multi-device sync across groups and direct chats.',
    targetUrl: 'https://gojoxkaguya-pairing.vercel.app/',
    ctaLabel: 'Open Pairing Website',
    accent: '#ff5fb5',
    highlights: [
      'Generates full session string directly after 8-character code verification',
      'Supports standard country-code phone input with instant code refresh',
      'Built for continuous multi-device hosting and automated workflows',
    ],
  },
  {
    id: 'mini',
    label: 'Mini Pairing',
    heading: 'Lightweight Instant Connection',
    summary:
      'Streamlined pairing portal tuned for rapid mobile linking with minimal page overhead and fast code delivery.',
    targetUrl: 'https://gojoxkaguya-mini.vercel.app/',
    ctaLabel: 'Open Mini Pairing',
    accent: '#22d3ee',
    highlights: [
      'Compact mobile-first interface built for quick one-handed pairing',
      'Fast code generation with low-bandwidth overhead on mobile networks',
      'Direct fallback when switching between active bot host instances',
    ],
  },
  {
    id: 'commands',
    label: 'Command Modules',
    heading: 'Explore Bot Prefix & Tools',
    summary:
      'Browse every supported command category, usage syntax, and permission level inside the Command Center.',
    targetUrl: 'https://gojo-xkaguya-commands-center.vercel.app/',
    ctaLabel: 'Open Command Center',
    accent: '#f59e0b',
    highlights: [
      'Indexed command directory covering media, group moderation, and utilities',
      'Clear prefix examples you can copy directly into any WhatsApp chat',
      'Paired with release notes shared through the official WhatsApp Channel',
    ],
  },
];
