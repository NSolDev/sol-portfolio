'use client';

import { useEffect, useState } from 'react';
import { learningByLocale } from '../src/content/learning';
import { hobbiesByLocale } from '../src/content/hobbies';
import { hobbyItems, type HobbyGalleryItem } from '../src/content/hobby-items';
import { hobbyArtwork } from '../src/content/hobby-artwork';
import type { Locale } from '../src/content/types';
import { AboutContent } from './about-content';

export type SectionId = 'projects' | 'about' | 'skills' | 'learning' | 'hobbies' | 'gallery';
const titles: Record<Locale, Record<SectionId, string>> = {
  es: { projects: 'Proyectos', about: 'Sobre mí', skills: 'Habilidades', learning: 'Aprendizaje', hobbies: 'Aficiones', gallery: 'Fotos de mi gato' },
  en: { projects: 'Projects', about: 'About me', skills: 'Skills', learning: 'Learning', hobbies: 'Hobbies', gallery: 'Cat photos' },
};

const learningIcons: Record<string, { src: string; position: string }> = {
  React: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg', position: 'react' },
  TypeScript: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/typescript/typescript-original.svg', position: 'typescript' },
  Python: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/python/python-original.svg', position: 'python' },
  Ciberseguridad: { src: '', position: 'security' },
  Cybersecurity: { src: '', position: 'security' },
  Codex: { src: '', position: 'codex' },
  'Claude Code': { src: 'https://cdn.simpleicons.org/anthropic', position: 'claude' },
};

function LearningTiles({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState<string | null>(null);
  const items = learningByLocale[locale].flatMap((item) => item.technologies.map((name) => ({ name, currentLevel: item.currentLevel })));
  const visibleItems = items;
  const active = visibleItems.find((item) => item.name === selected);
  useEffect(() => { setSelected(null); }, [locale]);

  return <>
    <div className="sidebar-content__body learning-tiles">
    <svg className="learning-tiles__doodles" viewBox="0 0 300 420" aria-hidden="true">
      <path d="M25 112C72 37 175 44 224 105s21 129-39 167S92 317 52 374" />
      <path d="M30 105l3-9 3 9 9 3-9 3-3 9-3-9-9-3zM240 75l2-6 2 6 6 2-6 2-2 6-2-6-6-2z" />
      <ellipse cx="46" cy="280" rx="17" ry="6" transform="rotate(-24 46 280)" /><circle cx="46" cy="280" r="11" />
    </svg>
    {visibleItems.map(({ name, currentLevel }) => {
      const icon = learningIcons[name];
      if (!icon) return null;
      const isSelected = selected === name;
      return <button key={name} className={'learning-tile learning-tile--' + icon.position} type="button" aria-label={name} aria-expanded={isSelected} onClick={() => setSelected(isSelected ? null : name)}>
        {name === 'Ciberseguridad' || name === 'Cybersecurity' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3zM8 12l3 3 5-6" /></svg> : name === 'Codex' ? <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="#111" d="M14.949 6.547a3.94 3.94 0 0 0-.348-3.273 4.11 4.11 0 0 0-4.4-1.934A4.1 4.1 0 0 0 8.423.2 4.15 4.15 0 0 0 6.305.086a4.1 4.1 0 0 0-1.891.948 4.04 4.04 0 0 0-1.158 1.753 4.1 4.1 0 0 0-1.563.679A4 4 0 0 0 .554 4.72a3.99 3.99 0 0 0 .502 4.731 3.94 3.94 0 0 0 .346 3.274 4.11 4.11 0 0 0 4.402 1.933c.382.425.852.764 1.377.995.526.231 1.095.35 1.67.346 1.78.002 3.358-1.132 3.901-2.804a4.1 4.1 0 0 0 1.563-.68 4.04 4.04 0 0 0 .506-4.716m-6.097 8.406a3.05 3.05 0 0 1-1.945-.694l.096-.054 3.23-1.838a.53.53 0 0 0 .265-.455v-4.49l1.366.778q.02.011.025.035v3.722c-.003 1.653-1.361 2.992-3.037 2.996m-6.53-2.75a2.95 2.95 0 0 1-.36-2.01l.095.057L5.29 12.09a.54.54 0 0 0 .53 0l3.949-2.246v1.555a.05.05 0 0 1-.022.041L6.473 13.3a3.06 3.06 0 0 1-4.15-1.098m-.85-6.94A3.02 3.02 0 0 1 3.07 3.949v3.785a.51.51 0 0 0 .262.451l3.93 2.237-1.366.779a.05.05 0 0 1-.048 0L2.585 9.342a2.98 2.98 0 0 1-1.113-4.094zm11.216 2.571-3.944-2.246 1.36-.778a.05.05 0 0 1 .019-.04.05.05 0 0 1 .048 0l3.268 1.86a2.98 2.98 0 0 1 1.105 4.095 3.02 3.02 0 0 1-.968.98V8.279a.52.52 0 0 0-.276-.445m1.36-2.015-.097-.057-3.226-1.837a.53.53 0 0 0-.533 0l-3.95 2.246V4.598a.05.05 0 0 1 .019-.04L9.533 2.7a3.07 3.07 0 0 1 3.257.139c.474.325.843.778 1.066 1.303.223.526.289 1.103.191 1.677M5.503 7.576l2.5-1.424 2.503 1.422v2.85l-2.503 1.422-2.5-1.423z"/></svg> : <img src={icon.src} alt="" aria-hidden="true" />}
        <span className="learning-tile__name">{name}</span>
        <span className="visually-hidden">{currentLevel}</span>
      </button>;
    })}
    </div>
    {active && <div id="learning-detail" className="learning-tiles__detail" role="status"><strong>{active.name}</strong><span>{active.currentLevel}</span></div>}
  </>;
}

export function SidebarContent({ section, locale }: { section: Exclude<SectionId, 'projects' | 'gallery' | 'skills'>; locale: Locale }) {
  const [hobbyCategory, setHobbyCategory] = useState<'games' | 'anime'>('games');
  if (section === 'about') return <AboutContent locale={locale} />;
  const content = () => {
    if (section === 'learning') return <LearningTiles locale={locale} />;
    if (section === 'hobbies') {
      const category = hobbyItems[hobbyCategory];
      const items = category.items;
      const imageItems = items.filter((item) => item.image);
      const textItems = items.filter((item) => !item.image);
      return <div className="hobbies-gallery">
        <p className="hobbies-gallery__subtitle">{locale === 'es' ? 'Cosas que me hacen feliz cuando no estoy programando.' : 'Things that make me happy when I am not programming.'}</p>
        <div className="hobbies-gallery__tabs" role="tablist" aria-label={locale === 'es' ? 'Categorías de aficiones' : 'Hobby categories'}>
          {(['games', 'anime'] as const).map((key) => <button key={key} type="button" role="tab" aria-selected={hobbyCategory === key} onClick={() => setHobbyCategory(key)}>{locale === 'es' ? hobbyItems[key].label.es : hobbyItems[key].label.en}</button>)}
        </div>
        {hobbyCategory === 'games' && <p className="hobbies-gallery__description">{hobbiesByLocale[locale][0].description}</p>}
        {hobbyCategory === 'anime' && <p className="hobbies-gallery__description">{hobbiesByLocale[locale][1].description}</p>}
        {imageItems.length > 0 && <div className="hobbies-gallery__grid">{imageItems.map((item) => <HobbyCard key={item.id} item={item} locale={locale} />)}</div>}
        {textItems.length > 0 && <ul className="hobbies-gallery__text-list" aria-label={locale === 'es' ? 'Otros juegos' : 'Other hobbies'}>{textItems.map((item) => <li key={item.id}>{item.title}</li>)}</ul>}
      </div>;
    }
    return null;
  };

  const title = titles[locale][section];
  const bodyClass = 'sidebar-content__body' + (section === 'learning' ? ' sidebar-content__body--learning' : '');
  return <><h2 id="sidebar-title">{title}</h2><div className={bodyClass}>{content()}</div></>;
}

function HobbyCard({ item, locale }: { item: HobbyGalleryItem; locale: Locale }) {
  const [imageStage, setImageStage] = useState<'remote' | 'local' | 'missing'>('remote');
  const image = imageStage === 'remote' ? hobbyArtwork[item.id] ?? item.image : item.image;
  return <article className="hobby-card">
    <div className={'hobby-card__image' + (imageStage === 'missing' ? ' hobby-card__image--pending' : '')}>{imageStage !== 'missing' && image && <img src={image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setImageStage((stage) => stage === 'remote' && hobbyArtwork[item.id] ? 'local' : 'missing')} />}{imageStage === 'missing' && <span>{locale === 'es' ? 'Imagen pendiente' : 'Image coming soon'}</span>}</div>
    <h3>{item.title}</h3>
  </article>;
}
