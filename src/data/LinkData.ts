
export interface LinkItem {
  url: string;
  name: string;
  logo?: string;
  mainId?: number;
}

export interface LinkGroup {
  id: number;
  name: string;
  paragraph?: string;
  links: LinkItem[];
}
const rawLinkData: Omit<LinkGroup, 'id'>[] = [
  {
    name: 'Sociales',
    links: [
      {
        name: 'Instagram',
        url: 'https://www.instagram.com/yigaly_art/',
        mainId: 1,
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg',
      },
      {
        name: 'Twitter / X',
        url: 'https://x.com/YigalyPof',
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/x.svg',
      },
      {
        name: 'Furaffinity',
        url: 'https://www.furaffinity.net/user/yigaly',
        // Requiere logo personalizado plano SVG
      },
      {
        name: 'Tiktok',
        url: 'https://www.tiktok.com/@yigalypof',
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/tiktok.svg',
      },
      {
        name: 'Telegram',
        url: 't.me/YigalyPofArtGalery',
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/telegram.svg',
      },
    ],
  },
  {
    name: 'Contact',
    paragraph: 'Formas directas de ponerte en contacto conmigo para colaboraciones o consultas.',
    links: [
      {
        name: 'Email',
        url: 'mailto:yigalycreations@gmail.com',
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/gmail.svg',
      },
      {
        name: 'Telegram',
        url: 't.me/Yigaly_Pof',
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/telegram.svg',
      },
    ],
  },
  {
    name: 'Support',
    paragraph: 'Enlaces a repositorios y proyectos destacados que he publicado.',
    links: [
      {
        name: 'Patron',
        url: 'https://patreon.com/Yigaly',
  
      },
      {
        name: 'Ko-fi',
        url: 'https://ko-fi.com/yigalycreations',
        // usa icono generic o personalizado SVG
      },
    ],
  },
  {
    name: 'Commissions',
    paragraph: 'Enlaces a repositorios y proyectos destacados que he publicado.',
    links: [
      {
        name: 'Commission Info',
        url: 'https://yigaly.github.io/comminfo/?fbclid=PAZXh0bgNhZW0CMTEAAaepIFl3D0MgJIXdfDhfGnApAf7UnB8K8kTx4FFBqKB7An2axjdBLiAfUOEXYw_aem_cJLt4Nk7sjPBh7ols5PA_A',
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg',
      },
      {
        name: 'Trello Queue',
        url: 'https://trello.com/invite/b/687170b60eb15163e755bdcd/ATTI415bb93fcdaef2c0ef3b32c5d24b500bD2F7C925/yigalys-commission-queue',
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/trello.svg',
      },
    ],
  },
];

export const LinkData: LinkGroup[] = rawLinkData.map((g, i) => ({
  ...g,
  id: i + 1,
}));

export default LinkData;
