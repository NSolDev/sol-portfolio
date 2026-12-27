'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { careerTabsByLocale, type CareerItem, type CareerTabId } from '../src/content/career';
import type { Locale } from '../src/content/types';
import { PaginationControls, useCareerPageCapacity } from './pagination';
import { PanelClose } from './program-window';
import windowStyles from './program-window.module.css';

const labels: Record<Locale, Record<CareerTabId, string>> = {
  es: { general: 'Todo', programming: 'Programación', criminology: 'Criminología', hospitality: 'Hostelería' },
  en: { general: 'All', programming: 'Programming', criminology: 'Criminology', hospitality: 'Hospitality' },
};

function CareerCard({ item, id, locale, index, reducedMotion }: { item: CareerItem; id: string; locale: Locale; index: number; reducedMotion: boolean | null }) {
  const [flipped, setFlipped] = useState(false);
  const titleId = `${id}-title`;
  const skillsId = `${id}-skills`;
  const toggle = () => setFlipped((value) => !value);
  const action = locale === 'es'
    ? `${flipped ? 'Mostrar experiencia' : 'Mostrar aptitudes aprendidas'}: ${item.title}`
    : `${flipped ? 'Show experience details' : 'Show learned skills'}: ${item.title}`;

  return <motion.li className={`career-card career-card--${index % 2 ? 'right' : 'left'}`} initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} transition={reducedMotion ? { duration: 0 } : { duration: .3, delay: Math.min(index * .045, .22) }}>
    <article className={`career-card__shell career-card__shell--tone-${index % 4}`} onClick={toggle}>
      <span className="career-pin" aria-hidden="true"><i /></span>
      <button className="career-card__toggle" type="button" aria-label={action} aria-pressed={flipped} aria-controls={skillsId} onClick={(event) => { event.stopPropagation(); toggle(); }} />
      <motion.div className="career-card__rotor" initial={false} animate={{ rotateY: flipped ? 180 : 0 }} transition={reducedMotion ? { duration: 0 } : { duration: .55, ease: [0.22, 0.7, 0.25, 1] }}>
        <div className="career-card__face career-card__front" aria-hidden={flipped}>
          <span className="career-date">{item.date}</span>
          <h3 id={titleId}>{item.title}</h3>
          <p className="career-subtitle">{item.subtitle}</p>
          <p className="career-description">{item.description}</p>
          <span className="career-turn-hint" aria-hidden="true">↻</span>
        </div>
        <div className="career-card__face career-card__back" aria-hidden={!flipped} id={skillsId}>
          <h3>{locale === 'es' ? 'Aptitudes aprendidas' : 'Skills learned'}</h3>
          <p className="career-subtitle">{item.title}</p>
          {item.badges?.length ? <ul className="career-skills">{item.badges.map((badge) => <li key={badge}>{badge}</li>)}</ul> : null}
          <span className="career-turn-hint" aria-hidden="true">↻</span>
        </div>
      </motion.div>
    </article>
  </motion.li>;
}

export function CareerTimeline({ locale, onLocale, onClose }: { locale: Locale; onLocale: (locale: Locale) => void; onClose: () => void }) {
  const panel = useRef<HTMLElement>(null);
  const pageArea = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<CareerTabId>('general');
  const [page, setPage] = useState(0);
  const { columns, pageSize } = useCareerPageCapacity(pageArea);
  const reducedMotion = useReducedMotion();
  const tabs = careerTabsByLocale[locale];
  const tabIds = tabs.map(({ id }) => id);
  const entries = tabs.find(({ id }) => id === selected)?.items ?? tabs[0].items;
  const pageCount = Math.max(1, Math.ceil(entries.length / pageSize));
  const visiblePage = Math.min(page, pageCount - 1);
  const pageItems = entries.slice(visiblePage * pageSize, (visiblePage + 1) * pageSize);
  const connectorPath = columns === 1 && pageItems.length > 1
    ? 'M 50 12 C 34 35 66 65 50 88'
    : pageItems.length > 2
      ? 'M 23 27 C 40 36 60 36 77 27 M 23 73 C 40 64 60 64 77 73 M 23 27 Q 15 50 23 73 M 77 27 Q 85 50 77 73'
      : 'M 24 34 Q 50 50 76 34';
  useEffect(() => setPage((current) => Math.min(current, pageCount - 1)), [pageCount]);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement && document.activeElement !== document.body
      ? document.activeElement
      : document.querySelector<HTMLElement>('button[aria-label^="Mapa del corcho"]');
    panel.current?.focus({ preventScroll: true });
    return () => { previousFocus?.focus({ preventScroll: true }); };
  }, []);

  const selectTab = (id: CareerTabId) => {
    setSelected(id);
    setPage(0);
  };
  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, id: CareerTabId) => {
    const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    event.stopPropagation();
    const next = tabIds[(tabIds.indexOf(id) + direction + tabIds.length) % tabIds.length];
    selectTab(next);
    panel.current?.querySelector<HTMLButtonElement>(`[data-career-tab="${next}"]`)?.focus();
  };

  return <motion.div className={`career-layer ${windowStyles.layer}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reducedMotion ? { duration: 0 } : { duration: .2 }}>
    <section ref={panel} tabIndex={-1} className={`career-sheet ${windowStyles.career} ${windowStyles.window}`} role="dialog" aria-modal="false" aria-labelledby="career-title" onKeyDown={(event) => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); setPage((value) => Math.max(0, Math.min(pageCount - 1, value + (event.key === 'ArrowRight' ? 1 : -1)))); } }}>
      <PanelClose onClose={onClose} label={locale === 'es' ? 'Cerrar trayectoria' : 'Close career timeline'} />
      <header className="career-header">
        <div className="career-header__top"><div className="career-header__actions">
          <div className="career-locale" role="group" aria-label={locale === 'es' ? 'Idioma' : 'Language'}><button aria-pressed={locale === 'es'} onClick={() => onLocale('es')}>ES</button><button aria-pressed={locale === 'en'} onClick={() => onLocale('en')}>EN</button></div>
        </div></div>
        <h2 id="career-title">{locale === 'es' ? 'Trayectoria' : 'Career'}</h2>
        <div className="career-tabs" role="tablist" aria-label={locale === 'es' ? 'Categorías de trayectoria' : 'Career categories'}>{tabs.map(({ id }) => <button key={id} id={`career-tab-${id}`} data-career-tab={id} role="tab" aria-selected={selected === id} aria-controls="career-entries" tabIndex={selected === id ? 0 : -1} onClick={() => selectTab(id)} onKeyDown={(event) => onTabKeyDown(event, id)}>{labels[locale][id]}</button>)}</div>
      </header>
      <div ref={pageArea} className="career-page" id="career-entries" role="tabpanel" aria-labelledby={`career-tab-${selected}`}>
        <svg className="career-thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={connectorPath} /></svg>
        <ol className={`career-cards${pageItems.length <= 2 ? ' career-cards--two' : ''}`} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${Math.ceil(pageItems.length / columns)}, minmax(0, 1fr))` }}>{pageItems.map((item, index) => <CareerCard key={`${selected}-${item.title}`} id={`career-${selected}-${visiblePage}-${index}`} item={item} locale={locale} index={visiblePage * pageSize + index} reducedMotion={reducedMotion} />)}</ol>
      </div>
      <PaginationControls page={visiblePage} pageCount={pageCount} onPageChange={setPage} locale={locale} label={locale === 'es' ? 'Páginas de trayectoria' : 'Career pages'} />
    </section>
  </motion.div>;
}
