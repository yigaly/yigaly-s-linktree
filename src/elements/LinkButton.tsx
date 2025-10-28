import React from "react";
import { useRef } from "react";
import type { LinkItem } from "../data/LinkData";
import "../css/link-button.css";
import SoundButton from "./SoundButton";

import Instagram from "../assets/svg/instagram.svg?react";
import XLogo from "../assets/svg/x.svg?react";
import Furaffinity from "../assets/svg/furaffinity.svg?react";
import Tiktok from "../assets/svg/tiktok.svg?react";
import Telegram from "../assets/svg/telegram.svg?react";
import Gmail from "../assets/svg/gmail.svg?react";
import Trello from "../assets/svg/trello.svg?react";
import Patreon from "../assets/svg/patreon.svg?react";
import Kofi from "../assets/svg/kofi.svg?react";
import CommissionInfo from "../assets/svg/commissioninfo.svg?react";

const basePath = import.meta.env.BASE_URL || "/";

interface LinkButtonProps {
  link: LinkItem;
  linkIndex: number;
}

const IconMap: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  instagram: Instagram,
  x: XLogo,
  furaffinity: Furaffinity,
  tiktok: Tiktok,
  telegram: Telegram,
  gmail: Gmail,
  trello: Trello,
  patreon: Patreon,
  kofi: Kofi,
  commissioninfo: CommissionInfo,
};

const LinkButton: React.FC<LinkButtonProps> = ({ link, linkIndex }) => {
  const getClassName = () => {
    switch (link.mainId) {
      case undefined:
        return "link-button default-class";
      default:
        return `link-button main-class-${link.mainId}`;
    }
  };

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    }, 200);
  };

  const LogoIcon = link.logo ? IconMap[link.logo.toLowerCase()] : null;

  return (
    <SoundButton>
      <button
        key={linkIndex}
        className={getClassName()}
        onClick={() => window.open(link.url, "_blank")}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {LogoIcon && (
          <>
            <LogoIcon
              fill="var(--logo-color)"
              className="link-button-logo logo-icon"
            />
            <LogoIcon
              fill="var(--logo-color)"
              className="link-button-logo2 logo-icon"
            />
          </>
        )}

        {link.name}
      </button>
      <audio
        ref={audioRef}
        src={`${basePath}sound/hoversound.mp3`}
        preload="auto"
      />
    </SoundButton>
  );
};

export default LinkButton;
