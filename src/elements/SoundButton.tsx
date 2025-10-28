import React, { useRef } from "react";

const basePath = import.meta.env.BASE_URL || "/";

const SoundButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  onClick,
  children,
  ...rest
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }

    if (onClick) onClick(e);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={`${basePath}sound/click2.wav`}
        preload="auto"
      />
      <button {...rest} onClick={handleClick}>
        {children}
      </button>
    </>
  );
};

export default SoundButton;
