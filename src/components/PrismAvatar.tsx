import { useEffect, useState } from 'react';
import { BOT_GIF_URL, FALLBACK_AVATAR_URL } from '../data/hubData';

export function PrismAvatar() {
  const [avatarSrc, setAvatarSrc] = useState<string>(FALLBACK_AVATAR_URL);

  useEffect(() => {
    let active = true;
    const probe = new Image();
    probe.referrerPolicy = 'no-referrer';
    probe.onload = () => {
      if (active && probe.naturalWidth > 0) {
        setAvatarSrc(BOT_GIF_URL);
      }
    };
    probe.src = BOT_GIF_URL;
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="prism-avatar-shell w-28 h-28 sm:w-32 sm:h-32 shrink-0">
      <div className="prism-avatar-inner">
        <img
          src={avatarSrc}
          alt="GOJOxKAGUYA bot emblem avatar"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          onError={() => setAvatarSrc(FALLBACK_AVATAR_URL)}
        />
      </div>
    </div>
  );
}
