import React from "react";
import { OtrasSecciones } from "../data/OtrasSecciones";
import type { Seccion } from "../data/OtrasSecciones";
import "../css/containers.css";
import "../css/content-section.css";

const ContentSections: React.FC = () => {
  return (
    <div className="central-container section-group">
      {OtrasSecciones.map((seccion: Seccion) => (
        <div
          key={seccion.id}
          id={`section-${seccion.id}`}
          className="central-container section-container"
        >
          <h2>{seccion.titulo}</h2>
          {seccion.galeria && (
            <div className="galeria">
              {/* Renderizar galería aquí si tienes componentes o imágenes */}
            </div>
          )}
          {seccion.descripcion && <p>{seccion.descripcion}</p>}
        </div>
      ))}
    </div>
  );
};

export default ContentSections;
