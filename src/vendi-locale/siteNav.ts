const SITE = 'https://www.josasimmobiliare.com';

export type NavItem = {
  label: string;
  href?: string;
  links?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  {
    label: 'Chi siamo',
    links: [
      { label: 'La nostra storia', href: `${SITE}/chi-siamo-e-team/#storia` },
      { label: 'Il team', href: `${SITE}/chi-siamo-e-team/#team` },
      { label: 'Il metodo Josas', href: `${SITE}/il-metodo-josas/` },
      { label: 'Lavora con noi', href: 'https://soluzioni.josasimmobiliare.com/lavora-con-noi-agente-immobiliare-roma/' },
      { label: 'Blog e guide', href: `${SITE}/blog-e-guide/` },
    ],
  },
  {
    label: 'Trova casa',
    links: [
      { label: 'Case in vendita', href: `${SITE}/immobili/?contratto=vendita` },
      { label: 'Case in affitto', href: `${SITE}/immobili/?contratto=affitto` },
      { label: 'Selezione Premium', href: `${SITE}/immobili/?collezione=luxury` },
      { label: 'Consigli per chi acquista', href: `${SITE}/consigli-per-chi-acquista/` },
      { label: 'Mutuo e costi', href: `${SITE}/mutuo-e-costi/` },
    ],
  },
  {
    label: 'Vendi casa',
    links: [
      { label: 'Vendi il tuo immobile', href: 'https://josasimmobiliare.com/residenziale/vendere-casa-roma/' },
      { label: 'Valuta il tuo immobile', href: `${SITE}/valutazione-omi/` },
      { label: 'Consigli per chi vende', href: `${SITE}/consigli-per-chi-vende/` },
      { label: 'Documenti per la vendita', href: `${SITE}/documenti-per-la-vendita/` },
    ],
  },
  { label: 'Trova locale', href: `${SITE}/opportunita-commerciali/` },
  { label: 'Vendi locale', href: '#top' },
  {
    label: 'Commerciale',
    links: [
      { label: 'Scopri il commerciale', href: `${SITE}/commerciale-hub/` },
      { label: 'Retail & High Street', href: `${SITE}/retail-high-street/` },
      { label: 'Capital Market', href: `${SITE}/capital-market/` },
      { label: 'Hospitality', href: `${SITE}/hospitality/` },
      { label: 'Corporate', href: `${SITE}/corporate/` },
      { label: 'Operazioni recenti', href: `${SITE}/operazioni-recenti/` },
    ],
  },
  { label: 'Contatti', href: `${SITE}/sedi/` },
];

export const searchHref = `${SITE}/immobili/`;
