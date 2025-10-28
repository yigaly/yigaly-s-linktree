import React from "react";
import { LinkData } from "../data/LinkData";
import "../css/navegation-link.css";
import { OtrasSecciones } from "../data/OtrasSecciones";
import SoundButton from "./SoundButton";

const NavigationLinks: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="nav-container ">
      {LinkData.map((group) => (
        <SoundButton>
          <button
            key={group.id}
            onClick={() => scrollToSection(`linkGroup-${group.id}`)}
            className="nav-link"
          >
            {group.name}
          </button>
        </SoundButton>
      ))}
      {OtrasSecciones.map((section) => (
        <SoundButton>
          <button
            key={section.id}
            onClick={() => scrollToSection(`section-${section.id}`)}
            className="nav-link"
          >
            {" "}
            {section.titulo}
          </button>
        </SoundButton>
      ))}
    </nav>
  );
};

export default NavigationLinks;
