import React, { useRef } from "react";

interface SoundButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const SoundButton: React.FC<SoundButtonProps> = ({
  onClick,
  children,
  ...rest
}) => {
  const clickSoundRef = useRef<HTMLAudioElement | null>(null);

  if (!clickSoundRef.current) {
    clickSoundRef.current = new Audio("/sound/click2.wav");
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    clickSoundRef.current!.pause();
    clickSoundRef.current!.currentTime = 0;
    clickSoundRef.current!.play().catch(() => {});

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <button {...rest} onClick={handleClick}>
      {children}
    </button>
  );
};

export default SoundButton;
