import { useState, useEffect, useRef } from "react";
import "./App.css";

import CoverContainer from "./elements/CoverContainer";
import PromoContainer from "./elements/PromoContainer";
import LinkContainer from "./elements/LinkContainer";
import NavigationLinks from "./elements/NavegationLinks";
import ContentSections from "./elements/ContentSection";
import SoundButton from "./elements/SoundButton";
import Background from "./elements/Background";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const basePath = import.meta.env.BASE_URL || "/";

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(`${basePath}music/music1.mp3`); // Nota: no slash extra después de basePath
      audioRef.current.loop = true;
    }

    if (isPlaying) {
      audioRef.current.play().catch((e) => {
        console.error("Error al reproducir audio:", e);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, basePath]);

  const toggleMusic = () => {
    setIsPlaying((prev) => !prev);
  };
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <Background>
        <CoverContainer />
        <PromoContainer />
        <NavigationLinks />
        <LinkContainer />
        <ContentSections />
        <NavigationLinks />
      </Background>
      <div className="option-button-container">
        <SoundButton onClick={toggleTheme} className="option-button">
          t
        </SoundButton>
        <SoundButton onClick={toggleMusic} className="option-button">
          m
        </SoundButton>
      </div>
    </>
  );
}

export default App;
