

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
        logo: 'Instagram',
      },
      {
        name: 'Twitter / X',
        url: 'https://x.com/YigalyPof',
        logo: 'x',
      },
      {
        name: 'Furaffinity',
        url: 'furaffinity',
        logo: 'furaffinity'
      },
      {
        name: 'Tiktok',
        url: 'https://www.tiktok.com/@yigalypof',
        logo: 'tiktok',
      },
      {
        name: 'Telegram',
        url: 't.me/YigalyPofArtGalery',
        logo: 'telegram',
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
        logo: 'gmail',
      },
      {
        name: 'Telegram',
        url: 't.me/Yigaly_Pof',
        logo: 'telegram',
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
        logo: `patreon`,
  
      },
      {
        name: 'Ko-fi',
        url: 'https://ko-fi.com/yigalycreations',
        logo: `kofi`,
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
        logo: 'commissioninfo',
      },
      {
        name: 'Trello Queue',
        url: 'https://trello.com/invite/b/687170b60eb15163e755bdcd/ATTI415bb93fcdaef2c0ef3b32c5d24b500bD2F7C925/yigalys-commission-queue',
        logo: 'trello',
      },
    ],
  },
];


export const LinkData: LinkGroup[] = rawLinkData.map((g, i) => ({
  ...g,
  id: i + 1,
}));

export default LinkData;