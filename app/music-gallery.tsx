'use client';

import { useEffect, useRef, useState } from 'react';
import { preconnect } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';
import { music } from '../src/content/music';
import type { Locale } from '../src/content/types';
import { PaginationControls } from './pagination';
import { PanelClose } from './program-window';
import windowStyles from './program-window.module.css';

const playerHeight = 80;
const moduleHeight = 108;                              

export function MusicGallery({ locale, onLocale, onClose }: { locale: Locale; onLocale: (locale: Locale) => void; onClose: () => void }) {
  const panel = useRef<HTMLElement>(null);
  const header = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState({ pageSize: 2, columns: 2 });
  const [page, setPage] = useState(0);
  const [retained, setRetained] = useState<number[]>([]);
  const pageSize = layout.pageSize;
  const pageCount = Math.ceil(music.playlists.length / pageSize);
  const reducedMotion = useReducedMotion();
  preconnect('https://open.spotify.com');
  preconnect('https://i.scdn.co');
  const start = page * pageSize;
  const end = Math.min(start + pageSize, music.playlists.length);
  useEffect(() => {
    const remember = (indices: number[]) => setRetained(previous => [...new Set([...previous, ...indices])]);
    remember(Array.from({ length: end - start }, (_, index) => start + index));
    if (end >= music.playlists.length) return;
    const warmNext = () => remember(Array.from({ length: Math.min(pageSize, music.playlists.length - end) }, (_, index) => end + index));
    if (typeof window.requestIdleCallback === 'function') {
      const idle = window.requestIdleCallback(warmNext, { timeout: 2500 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = window.setTimeout(warmNext, 1200);
    return () => window.clearTimeout(timer);
  }, [start, end, pageSize]);
  useEffect(() => {
    const sheet = panel.current;
    const heading = header.current;
    const players = grid.current;
    if (!sheet || !heading || !players) return;
    const measure = () => {
      if (!players.clientWidth || !heading.getBoundingClientRect().height) return;
      const width = players.clientWidth;
      const columns = width >= 650 ? 2 : 1;
      const rowGap = parseFloat(getComputedStyle(players).rowGap) || 0;
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
      const viewportMargin = window.innerWidth <= 640 ? 20 : 32;
      const maxHeight = Math.min(820, viewportHeight - viewportMargin);
      const titleHeight = sheet.firstElementChild?.getBoundingClientRect().height ?? 46;

      const availableHeight = maxHeight - heading.getBoundingClientRect().height - titleHeight - 106;
      const rows = Math.max(1, Math.floor((availableHeight + rowGap) / (moduleHeight + rowGap)));
      setLayout((current) => {
        const pageSize = Math.min(music.playlists.length, columns * rows);
        return current.pageSize === pageSize && current.columns === columns ? current : { pageSize, columns };
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(sheet);
    observer.observe(heading);
    window.addEventListener('resize', measure);
    window.visualViewport?.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.visualViewport?.removeEventListener('resize', measure);
    };
  }, []);
  useEffect(() => { setPage((current) => Math.min(current, pageCount - 1)); }, [pageCount]);
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement && document.activeElement !== document.body
      ? document.activeElement : document.querySelector<HTMLElement>('button[aria-label^="Tocadiscos"]');
    panel.current?.focus({ preventScroll: true });
    return () => previousFocus?.focus({ preventScroll: true });
  }, []);
  const changePage = (direction: number) => setPage((current) => Math.max(0, Math.min(pageCount - 1, current + direction)));

  return <motion.div className={`career-layer music-layer ${windowStyles.layer}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reducedMotion ? { duration: 0 } : { duration: .2 }} onPointerDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={panel} tabIndex={-1} className={`career-sheet music-sheet ${windowStyles.music} ${windowStyles.window}`} role="dialog" aria-modal="false" aria-labelledby="music-title" onKeyDown={(event) => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); changePage(event.key === 'ArrowLeft' ? -1 : 1); } }}>
      <PanelClose onClose={onClose} label={locale === 'es' ? 'Cerrar música' : 'Close music'} />
      <header ref={header} className="career-header music-header"><div className="music-header__title"><h2 id="music-title">{locale === 'es' ? 'Música' : 'Music'}</h2><div className="career-header__actions">
        <div className="career-locale" role="group" aria-label={locale === 'es' ? 'Idioma' : 'Language'}><button aria-pressed={locale === 'es'} onClick={() => onLocale('es')}>ES</button><button aria-pressed={locale === 'en'} onClick={() => onLocale('en')}>EN</button></div>

      </div></div><p>{locale === 'es' ? 'Te enseño un poco de mis gustos musicales por si coincidimos en oficina o en llamada!' : 'Here is a little of my music taste in case we meet at the office or on a call!'}</p></header>
      <div ref={grid} className="music-embed-grid" style={{ gridTemplateColumns: `repeat(${layout.columns}, minmax(0, 1fr))`, gridAutoRows: moduleHeight }}>{music.playlists.map((id, index) => {
        const visible = index >= start && index < end;
        if (!visible && !retained.includes(index)) return null;
        return <figure key={id} hidden={!visible} className={windowStyles.playlist}><figcaption>{locale === 'es' ? 'Lista' : 'Playlist'} {String(index + 1).padStart(2, '0')} <span>Spotify</span></figcaption><iframe height={playerHeight} title={`${locale === 'es' ? 'Playlist de Spotify' : 'Spotify playlist'} ${index + 1}`} src={`https://open.spotify.com/embed/playlist/${id}?utm_source=generator`} loading="eager" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" /></figure>;
      })}</div>
      <PaginationControls page={page} pageCount={pageCount} onPageChange={setPage} locale={locale} label={locale === 'es' ? 'Páginas de música' : 'Music pages'} />
    </section>
  </motion.div>;
}
