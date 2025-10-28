import React from "react";
import { useRef } from "react";
import type { LinkItem } from "../data/LinkData";
import "../css/link-button.css";
import SoundButton from "./SoundButton";

interface LinkButtonProps {
  link: LinkItem;
  linkIndex: number;
}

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
    // Si el mouse sale antes, cancelamos el timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    // Si ya hay un timeout pendiente, lo limpiamos
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Creamos nuevo timeout y guardamos su referencia
    timeoutRef.current = setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    }, 200);
  };

  return (
    <SoundButton>
      <button
        key={linkIndex}
        className={getClassName()}
        onClick={() => window.open(link.url, "_blank")}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {link.logo && (
          <>
            <img src={link.logo} className="link-button-logo logo-icon " />
            <img src={link.logo} className="link-button-logo2 logo-icon " />
          </>
        )}
        {link.name}
      </button>
      <audio ref={audioRef} src="/sound/hoversound.mp3" preload="auto" />
    </SoundButton>
  );
};

export default LinkButton;
