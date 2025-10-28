export interface Seccion {
  id: string;
  titulo: string;
  galeria?: string[];
  descripcion: string;
}

export const OtrasSecciones: Seccion[] = [
  {
    id: "about-me",
    titulo: "About me",
    descripcion: "Breve presentación personal: intereses, formación y valores. Aquí puedes añadir una pequeña biografía, idiomas y enlaces a redes o CV."
  },

];