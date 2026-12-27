'use client';
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import { projectsByLocale, type Project } from '../src/content/projects';
import type { Locale } from '../src/content/types';
import { useModalFocus } from './modal-focus';
import type { RefObject } from 'react';
import { InterfaceIcon, PanelClose } from './program-window';
import windowStyles from './program-window.module.css';

const devicon: Record<string, string> = {
  Rust: 'rust/rust-original.svg', 'Tauri 2': 'tauri/tauri-original.svg', Zustand: 'zustand/zustand-original.svg', NestJS: 'nestjs/nestjs-original.svg', Stripe: 'stripe/stripe-original.svg', 'Docker Compose': 'docker/docker-original.svg', Docker: 'docker/docker-original.svg', 'Docker/Vercel': 'docker/docker-original.svg', 'Next.js': 'nextjs/nextjs-original.svg', React: 'react/react-original.svg', TypeScript: 'typescript/typescript-original.svg',
  'Tailwind CSS': 'tailwindcss/tailwindcss-original.svg', PostgreSQL: 'postgresql/postgresql-original.svg',
  Prisma: 'prisma/prisma-original.svg', Vitest: 'vitest/vitest-original.svg',
  Playwright: 'playwright/playwright-original.svg',
  Vite: 'vitejs/vitejs-original.svg', 'Node.js': 'nodejs/nodejs-original.svg',
  Redis: 'redis/redis-original.svg', Python: 'python/python-original.svg', Flask: 'flask/flask-original.svg',
  MySQL: 'mysql/mysql-original.svg', HTML5: 'html5/html5-original.svg', CSS3: 'css3/css3-original.svg',
  'Bootstrap 5': 'bootstrap/bootstrap-original.svg', JavaScript: 'javascript/javascript-original.svg',
  Java: 'java/java-original.svg',
};

function TechnologyIcon({ name }: { name: string }) {
  const icon = devicon[name];
  return <span className="project-tech" title={name}>
    {icon ? <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/${icon}`} alt="" aria-hidden="true" /> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" /></svg>}
    <span>{name}</span>  </span>;
}

function TechnologyStack({ technologies, locale }: { technologies: string[]; locale: Locale }) {
  return <div className="project-tech-stack" aria-label={locale === 'es' ? 'Tecnologías' : 'Technologies'}>{technologies.map((name) => <TechnologyIcon key={name} name={name} />)}</div>;
}

function ProjectCard({ project, locale, active }: { project: Project; locale: Locale; active: boolean }) {
  const [screenshot, setScreenshot] = useState(0);
  const link = project.links?.[0];
  const shots = project.screenshots;
  return <div className="project-card__content" inert={!active}>
    <div className="project-card__media">
      {shots?.length ? <img src={shots[screenshot].src} alt={`${project.title} · ${shots[screenshot].caption[locale]}`} /> : project.image ? <img src={project.image} alt={project.title} /> : <span>{locale === 'es' ? 'Captura no disponible' : 'Screenshot unavailable'}</span>}
      {shots && shots.length > 1 && <div className="project-screenshots" aria-label={locale === 'es' ? 'Capturas' : 'Screenshots'}>
        <button type="button" onClick={() => setScreenshot((screenshot + shots.length - 1) % shots.length)} aria-label={locale === 'es' ? 'Captura anterior' : 'Previous screenshot'}>←</button>
        <span aria-live="polite">{locale === 'es' ? `Captura ${screenshot + 1} de ${shots.length}` : `Screenshot ${screenshot + 1} of ${shots.length}`} · {shots[screenshot].caption[locale]}</span>
        <button type="button" onClick={() => setScreenshot((screenshot + 1) % shots.length)} aria-label={locale === 'es' ? 'Captura siguiente' : 'Next screenshot'}>→</button>
      </div>}
    </div>
    <div className="project-card__body"><h3>{project.title}</h3>
      <p>{project.description}</p>
      {(project.problem || project.decisions) && <dl className="project-card__details">
        {project.problem && <div><dt>{locale === 'es' ? 'Qué problema resolví' : 'Problem I solved'}</dt><dd>{project.problem}</dd></div>}
        {project.decisions && <div><dt>{locale === 'es' ? 'Decisión técnica' : 'Technical decision'}</dt><dd>{project.decisions}</dd></div>}
      </dl>}
      <TechnologyStack technologies={project.technologies} locale={locale} />
      {link && <a className="project-card__link" href={link.href} tabIndex={active ? 0 : -1} aria-disabled={!active} onClick={(event) => { if (!active) event.preventDefault(); }} target="_blank" rel="noopener noreferrer">{locale === 'es' ? 'Ver proyecto' : 'View project'} <span aria-hidden="true">→</span></a>}
    </div>
  </div>;
}

export function ProjectsCarousel({ locale, onClose, returnFocus }: { locale: Locale; onClose: () => void; returnFocus: RefObject<HTMLElement | null> }) {
  const projects = projectsByLocale[locale];
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const gesture = useRef<{ x: number; index: number; pointerId: number } | null>(null);
  const dragged = useRef(false);
  const dragX = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  useModalFocus(panel, '.room-host [aria-label^="Monitor"]', returnFocus);
  const select = (index: number) => setActive((index + projects.length) % projects.length);
  const move = (direction: number) => select(active + direction);
  const pointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('a, button, .project-tech')) return;
    if (event.pointerType !== 'touch' && !target.closest('.project-card__media')) return;
    gesture.current = { x: event.clientX, index: active, pointerId: event.pointerId };
    dragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const pointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!gesture.current || gesture.current.pointerId !== event.pointerId) return;
    const distance = event.clientX - gesture.current.x;
    if (Math.abs(distance) > 8) dragged.current = true;
    dragX.set(Math.max(-80, Math.min(80, distance)));
  };
  const pointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const distance = event.clientX - start.x;
    if (Math.abs(distance) > 45) { select(start.index + (distance < 0 ? 1 : -1)); dragged.current = true; }
    gesture.current = null;
    animate(dragX, 0, reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 26 });
  };
  const cards = projects.map((project, cardIndex) => {
    const distance = (cardIndex - active + projects.length) % projects.length;
    const offset = distance > projects.length / 2 ? distance - projects.length : distance;
    const preview = offset !== 0;
    return <motion.article key={project.id} className={`project-card ${preview ? 'project-card--preview' : 'project-card--active'}`}
      initial={false} animate={{ x: `${offset * 62}%`, scale: preview ? (Math.abs(offset) > 1 ? .78 : .92) : 1, opacity: Math.abs(offset) > 1 ? .24 : preview ? .86 : 1 }}
      transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 28 }}
      style={{ zIndex: projects.length - Math.abs(offset), pointerEvents: Math.abs(offset) > 1 ? 'none' : 'auto' }}
      role={preview ? 'button' : 'article'} tabIndex={preview && Math.abs(offset) === 1 ? 0 : preview ? -1 : undefined} aria-hidden={Math.abs(offset) > 1 || undefined} aria-label={preview ? (locale === 'es' ? `Seleccionar ${project.title}` : `Select ${project.title}`) : undefined}
      onClick={() => { if (!dragged.current && preview) { select(cardIndex); panel.current?.focus({ preventScroll: true }); } dragged.current = false; }}
      onKeyDown={(event) => { if (preview && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); select(cardIndex); panel.current?.focus({ preventScroll: true }); } }}>
      <ProjectCard project={project} locale={locale} active={!preview} />
    </motion.article>;
  });
  return <motion.div className="center-layer projects-layer" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} initial={{ opacity: 0, scale: reducedMotion ? 1 : .98 }} animate={{ opacity: 1, scale: 1 }} transition={reducedMotion ? { duration: 0 } : { duration: .22, ease: [0.22, 0.7, 0.25, 1] }}><section ref={panel} tabIndex={-1} className={`center-sheet projects-sheet ${windowStyles.projects} ${windowStyles.window}`} role="dialog" aria-modal="true" aria-roledescription={locale === 'es' ? 'carrusel' : 'carousel'} aria-labelledby="projects-title" onKeyDown={(event) => { if (event.target === event.currentTarget && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); } }}>
    <PanelClose onClose={onClose} label={locale === 'es' ? 'Cerrar proyectos' : 'Close projects'} />
    <div className="projects-heading"><h2 id="projects-title">{locale === 'es' ? 'Proyectos' : 'Projects'}</h2></div>
    <motion.div className="project-carousel-stage" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onClickCapture={(event) => { if (dragged.current) { event.preventDefault(); event.stopPropagation(); dragged.current = false; } }}>
      <motion.div className={windowStyles.projectTrack} style={{ x: dragX }}>{cards}</motion.div>
    </motion.div>
    <nav className="project-navigation" aria-label={locale === 'es' ? 'Navegación de proyectos' : 'Project navigation'}>
      <button type="button" onClick={() => move(-1)} aria-label={locale === 'es' ? 'Proyecto anterior' : 'Previous project'}>←</button>
      <span role="status">{locale === 'es' ? `Proyecto ${active + 1} de ${projects.length}` : `Project ${active + 1} of ${projects.length}`}</span>
      <button type="button" onClick={() => move(1)} aria-label={locale === 'es' ? 'Proyecto siguiente' : 'Next project'}>→</button>
    </nav>
  </section></motion.div>;
}



