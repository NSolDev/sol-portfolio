import type { Locale } from "./types";

export interface Certification {
  name: string;
  type: 'qualification' | 'completed-course';
  issuer?: string;

  date?: string;
  hours?: number;

  website?: string;

  url?: string;

  image?: string;
  imageIsPlaceholder?: boolean;
  imageIsLogo?: boolean;
  imageCreditUrl?: string;
}


const credentialContent: Record<Locale, Certification[]> = {
  es: [
    {
      name: "Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
      type: 'qualification',
      issuer: 'Grupo Euroformac',
      date: '2024 - 2026',
    },
    {
      name: "Grado en Criminología",
      type: 'qualification',
      issuer: 'Universidad de Málaga',
    },
    {
      name: "Claude Code 101",
      type: 'completed-course',
      issuer: "Claude Academy",
      image: '/images/certifications/claude-code-101.png',
    },
    {
      name: "Introducción a la Ciberseguridad",
      type: 'completed-course',
      issuer: 'Cisco Networking Academy',
      date: '9 de diciembre de 2026',
      hours: 6,
      image: '/images/certifications/cisco-introduction-cybersecurity.webp',
    },
  ],
  en: [
    {
      name: "Higher Diploma in Web Application Development (DAW)",
      type: 'qualification',
      issuer: 'Euroformac Group',
      date: '2024 - 2026',
    },
    {
      name: "Bachelor's Degree in Criminology",
      type: 'qualification',
      issuer: 'University of Málaga',
    },
    {
      name: "Claude Code 101",
      type: 'completed-course',
      issuer: "Claude Academy",
      image: '/images/certifications/claude-code-101.png',
    },
    {
      name: 'Introduction to Cybersecurity',
      type: 'completed-course',
      issuer: 'Cisco Networking Academy',
      date: 'December 9, 2026',
      hours: 6,
      image: '/images/certifications/cisco-introduction-cybersecurity.webp',
    },
  ],
};

const institutionLogos = [
  'https://feriadelempleo.malaga.eu/export/sites/imfe-feria/.galleries/IMAGENES-Logos-Empresas/Imagenes-Logos-Empresas-2025/Grupo-Euroformac.png',
  'https://upload.wikimedia.org/wikipedia/commons/2/21/Universidad_de_M%C3%A1laga.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg',
];
const logoCredits = [
  'https://feriadelempleo.malaga.eu/',
  'https://commons.wikimedia.org/wiki/File:Universidad_de_M%C3%A1laga.jpg',
  'https://commons.wikimedia.org/wiki/File:Anthropic_logo.svg',
];
const officialWebsites = [
  'https://fpeuroformac.com/fp-grado-superior-desarrollo-de-aplicaciones-web-online/',
  'https://www.uma.es/grado-en-criminologia',
  'https://academy.claude.com/courses/claude-101',
  'https://www.netacad.com/courses/introduction-to-cybersecurity',
];
const withLogos = (items: Certification[]): Certification[] => items.map((item, index) => ({
  ...item,
  website: officialWebsites[index],
  ...(item.image ? {} : {
    image: institutionLogos[index],
    imageIsLogo: true,
    imageCreditUrl: logoCredits[index],
  }),
}));

export const certificationsByLocale: Record<Locale, Certification[]> = {
  es: withLogos(credentialContent.es),
  en: withLogos(credentialContent.en),
};
