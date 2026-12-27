import type { Locale } from '../src/content/types';
import styles from './about-content.module.css';

const icons = {
  search: 'M20 20l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16',
  shield: 'M12 3 4 6v5c0 5 3.4 8.3 8 10 4.6-1.7 8-5 8-10V6l-8-3Zm-4 9 2.5 2.5L16 9',
  compass: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-5-4-2 6-6 2 2-6 6-2Z',
} as const;

type Icon = keyof typeof icons;
const principles: Record<Locale, { icon: Icon; title: string; description: string }[]> = {
  es: [
    { icon: 'search', title: 'Investigo', description: 'No me conformo con saber que algo funciona. Quiero entender por qué.' },
    { icon: 'code', title: 'Construyo', description: 'Transformo ideas y problemas en soluciones digitales.' },
    { icon: 'shield', title: 'Protejo', description: 'Tengo presente la seguridad, la calidad y la privacidad desde el desarrollo.' },
    { icon: 'compass', title: 'Exploro', description: 'Aprendo, experimento y busco nuevas formas de hacer las cosas.' },
  ],
  en: [
    { icon: 'search', title: 'I investigate', description: 'I want to understand why things work, beyond knowing that they do.' },
    { icon: 'code', title: 'I build', description: 'I turn ideas and problems into digital solutions.' },
    { icon: 'shield', title: 'I protect', description: 'I keep security, quality and privacy in mind throughout development.' },
    { icon: 'compass', title: 'I explore', description: 'I learn, experiment and look for new ways to do things.' },
  ],
};

const copy = {
  es: {
    title: 'Sobre mí',
    paragraphs: [
      'Soy desarrolladora full stack con formación en Desarrollo de Aplicaciones Web y Criminología. Aunque puedan parecer dos disciplinas diferentes, ambas comparten algo que me apasiona: investigar, comprender problemas y encontrar soluciones.',
      'Disfruto convirtiendo ideas en experiencias digitales funcionales, creativas y seguras.',
    ],
    quote: 'Siempre hay algo nuevo que aprender, un problema que resolver y una idea esperando convertirse en realidad.',
    portrait: 'Retrato de Sol en pixel art con auriculares',
  },
  en: {
    title: 'About me',
    paragraphs: [
      'I’m a full stack developer with a background in Web Application Development and Criminology. These two disciplines share something I’m passionate about: investigating, understanding problems and finding solutions.',
      'I enjoy turning ideas into functional, creative and secure digital experiences.',
    ],
    quote: 'There’s always something new to learn, a problem to solve and an idea waiting to become reality.',
    portrait: 'Pixel art portrait of Sol wearing headphones',
  },
} as const;

function AboutIcon({ name }: { name: Icon }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

function Plant() {
  return <svg className={styles.plant} viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#362c3d" d="M2 5h2V3h5v2h2v3h2V5h2V2h6v5h-2v3h-3v2h-3v2h8v4h-2v5H5v-5H3v-4h8v-2H8v-2H5V8H2Z" />
    <g className={styles.leaves}>
      <path fill="#64884a" d="M4 5h4v2h2v4H7V9H5V7H4Zm11 1h2V4h3v3h-2v2h-3v3h-2V8h2Z" />
      <path fill="#a8d16b" d="M4 5h4v2h2v2H7V7H4Zm13-1h3v2h-3v2h-2V6h2Z" />
      <path fill="#8eb755" d="M11 9h2v6h-2Z" />
    </g>
    <path fill="#b96645" d="M6 17h12v5H6Z" /><path fill="#eda561" d="M6 17h9v4H6Z" /><path fill="#f5bb78" d="M4 15h16v3H4Z" /><path fill="#ffe0a2" d="M4 15h9v1H4Z" />
  </svg>;
}

export function AboutContent({ locale }: { locale: Locale }) {
  const content = copy[locale];
  return <article className={styles.about} aria-labelledby="sidebar-title">
    <header className={styles.heading}>
      <div className={styles.title}><AboutIcon name="code" /><h2 id="sidebar-title">{content.title}</h2><span className={styles.sparkle} aria-hidden="true">✦</span></div>
    </header>
    <div className={styles.hero}>
      <figure className={styles.portrait}><img src="/portraits/sol-about-transparent.webp" alt={content.portrait} width={1254} height={1254} /></figure>
      <div className={styles.introduction}>{content.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    </div>
    <ul className={styles.principles}>
      {principles[locale].map((item, index) => <li key={item.icon} className={styles.card} style={{ animationDelay: `${index * 70 + 160}ms` }}>
        <AboutIcon name={item.icon} /><h3>{item.title}</h3><p>{item.description}</p>
      </li>)}
    </ul>
    <blockquote className={styles.quote}>
      <Plant /><p>“{content.quote}”</p>
      <span className={styles.cat} aria-hidden="true"><img src="/scene/isometric/cat/cat-sleeping-r1.png" alt="" /><span className={styles.sleep}>z</span></span>
    </blockquote>
  </article>;
}
