'use client';
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RoomScene, type MonitorPowerState } from '../src/scene/RoomScene';
import type { ObjectId } from '../src/scene/manifest';
import { initialInteractionModel, reduceInteraction, type SceneEvent } from '../src/scene/interaction';
import { profiles } from '../src/content/profile';
import { SidebarContent, type SectionId } from './portfolio-panel';
import { ProjectsCarousel } from './scene-overlays';
import { CatGallery } from './cat-gallery';
import { CertificationsGallery } from './certifications-gallery';
import { CareerTimeline } from './career-timeline';
import { MusicGallery } from './music-gallery';
import { SkillsModal } from './skill-tree';
import { ContactFooter } from './contact-footer';
import { CloseButton, InterfaceIcon } from './program-window';
import { socialsByLocale } from '../src/content/socials';
import type { Atmosphere } from '../src/scene/ambient-effects';
import { VeigarGuide } from './veigar-guide';
import windowStyles from './program-window.module.css';

type SidebarSection = Exclude<SectionId, 'projects' | 'gallery' | 'skills'>;
type Theme = Atmosphere;
const environments: {id: Theme; es: string; en: string}[] = [{id:'day',es:'Día',en:'Day'},{id:'sunset',es:'Atardecer',en:'Sunset'},{id:'night',es:'Noche',en:'Night'},{id:'rain',es:'Lluvia',en:'Rain'}];
const isTheme = (value: string | null): value is Theme => environments.some(({id}) => id === value);
type View = { kind: 'intro' | 'closed' } | { kind: 'contact'; object: ObjectId } | { kind: 'sidebar'; section: SidebarSection; object: ObjectId } | { kind: 'projects' | 'cat' | 'career' | 'music' | 'certifications' | 'skills'; object: ObjectId };
const sections: Partial<Record<ObjectId, SidebarSection>> = { journal: 'learning', 'about-me': 'about', switch: 'hobbies' };
function PortfolioSidebar({ view, locale, onLocale, onClose }: { view: View; locale: 'es' | 'en'; onLocale: (locale: 'es' | 'en') => void; onClose: () => void }) {
  const reducedMotion = useReducedMotion();
  const visible = view.kind === 'intro' || view.kind === 'sidebar';
  const lastVisible = useRef<View>(view);
  if (visible) lastVisible.current = view;
  const displayed = visible ? view : lastVisible.current;
  const intro = displayed.kind === 'intro';
  const profile = profiles[locale];
  const contacts = socialsByLocale[locale];
  const skills = locale === 'es' ? ['Desarrollo web', 'IA aplicada · aprendizaje', 'Ciberseguridad · aprendizaje', 'Análisis e investigación'] : ['Web development', 'Applied AI · learning', 'Cybersecurity · learning', 'Analysis & research'];
  return <motion.aside className={`sidebar ${windowStyles.sidebar} ${windowStyles.window}`} data-panel={intro?'intro':'section'} data-section={displayed.kind === 'sidebar' ? displayed.section : undefined} aria-label={locale === 'es' ? 'Panel del portfolio' : 'Portfolio panel'} aria-hidden={!visible} inert={!visible} initial={false} animate={{ opacity: visible ? 1 : 0, y: visible || reducedMotion ? 0 : 10 }} transition={{duration:reducedMotion?0:.22}}>
    <div className="sidebar-inner">
      <div className="sidebar-top">
        <div className="locale-switch" role="group" aria-label={locale === 'es' ? 'Idioma' : 'Language'}><button type="button" aria-pressed={locale === 'es'} onClick={() => onLocale('es')}>ES</button><button type="button" aria-pressed={locale === 'en'} onClick={() => onLocale('en')}>EN</button></div>
        <CloseButton onClose={onClose} label={locale==='es'?'Cerrar panel':'Close panel'} />
      </div>
      {intro ? <div className="refugio-profile">
        <div className="refugio-identity"><img src="/portraits/sol-profile.webp" width={64} height={64} alt={locale==='es'?'Retrato pixel art de Sol':'Sol’s pixel art portrait'}/><div><h1>{profile.name}</h1><p>{profile.role}</p></div></div>
        {profile.availability && <p className="refugio-availability" title={profile.availability}><span aria-hidden="true"/>{locale==='es'?'Disponible para trabajar':'Available for work'}</p>}
        <p className="refugio-bio">{profile.tagline}</p>
        <ul className="refugio-skills" aria-label={locale==='es'?'Competencias profesionales':'Professional skills'}>{skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
        <div className="refugio-links">
          {contacts.filter(contact=>contact.icon==='github'||contact.icon==='linkedin').map(contact=><a key={contact.icon} href={contact.href} target="_blank" rel="noreferrer" aria-label={contact.label} title={contact.label}><InterfaceIcon name={contact.icon==='github'?'github':'linkedin'}/><span>{contact.label}</span></a>)}
          {profile.cvUrl?<a href={profile.cvUrl} download aria-label="CV"><InterfaceIcon name="cv"/><span>CV</span></a>:<button type="button" disabled title={locale==='es'?'CV pendiente':'CV pending'} aria-label={locale==='es'?'CV pendiente':'CV pending'}><InterfaceIcon name="cv"/><span>CV</span></button>}
          <a href={contacts.find(contact=>contact.icon==='email')?.href} aria-label={locale==='es'?'Contacto':'Contact'}><InterfaceIcon name="mail"/><span>{locale==='es'?'Contacto':'Contact'}</span></a>
        </div>
      </div> : displayed.kind === 'sidebar' ? <div className="sidebar-content"><AnimatePresence mode="wait" initial={false}><motion.div key={displayed.section} className="sidebar-content__transition" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reducedMotion ? { duration: 0 } : { duration: .18 }}><SidebarContent section={displayed.section} locale={locale} /></motion.div></AnimatePresence></div> : null}
    </div>
  </motion.aside>;
}

export default function Home() {
  const [interaction, dispatch] = useReducer(reduceInteraction, initialInteractionModel);
  const [monitorPowerState, setMonitorPowerState] = useState<MonitorPowerState>('idle');
  const [locale, setLocale] = useState<'es' | 'en'>('es');
  const [theme, setTheme] = useState<Theme>('day');
  const manualTheme = useRef<Theme | null>(null);
  const [ambientSparkles, setAmbientSparkles] = useState(true);
  const [view, setView] = useState<View>({ kind: 'closed' });
  const modalOpen = view.kind === 'projects' || view.kind === 'cat' || view.kind === 'certifications' || view.kind === 'skills';
  const showRoomPreferences = view.kind === 'closed' || view.kind === 'intro' || view.kind === 'sidebar';
  const current = useRef(view); current.current = view;
  const contactDismiss = useRef<(() => void) | null>(null);
  const modalOpener = useRef<HTMLElement | null>(null);
  const pendingOpen = useRef<ObjectId | null>(null);
  const activate = useCallback((id: ObjectId) => {
    if (id === 'backpack') {
      modalOpener.current = document.querySelector<HTMLElement>('.room-host button[title="Mochila"], .room-host button[title="Backpack"]');
    }
    if (id === 'monitor' || id === 'cat') {
      const label = id === 'monitor' ? 'Monitor' : locale === 'es' ? 'Gato' : 'Cat';
      modalOpener.current = document.querySelector<HTMLElement>(`.room-host button[title="${label}"]`);
    }
    if (id === 'fairy-lights') {
      modalOpener.current = document.querySelector<HTMLElement>('.room-host button[title="Lámpara de la librería"], .room-host button[title="Bookshelf lamp"]');
    }
    if (id === 'monitor') setView({ kind: 'projects', object: id });
    else if (id === 'cat') setView({ kind: 'cat', object: id });
    else if (id === 'backpack') setView({ kind: 'certifications', object: id });
    else if (id === 'fairy-lights') setView({ kind: 'skills', object: id });
    else if (id === 'corkboard-map') setView({ kind: 'career', object: id });
    else if (id === 'turntable') setView({ kind: 'music', object: id });
    else if (id === 'contact-letter') setView({ kind: 'contact', object: id });
    else if (sections[id]) setView({ kind: 'sidebar', section: sections[id], object: id });
    if (!interaction.activeIds.includes(id) && id !== 'cat') dispatch({ type: 'object-activated', id });
  }, [interaction.activeIds, locale]);
  const finishClose = useCallback(() => {
    const active = current.current;
    if ('object' in active) dispatch({ type: 'object-deactivated', id: active.object });
    current.current = { kind: 'closed' };
    setView({ kind: 'closed' });
    const next = pendingOpen.current;
    pendingOpen.current = null;
    if (next) activate(next);
  }, [activate]);
  const close = useCallback(() => {
    if (current.current.kind === 'contact' && contactDismiss.current) contactDismiss.current();
    else finishClose();
  }, [finishClose]);
  const registerContactDismiss = useCallback((dismiss: () => void) => { contactDismiss.current = dismiss; }, []);
  const open = useCallback((id: ObjectId) => {
    const previous = current.current;
    if (previous.kind === 'contact' && contactDismiss.current) {
      if (previous.object !== id) pendingOpen.current = id;
      contactDismiss.current();
      return;
    }
    if ('object' in previous && previous.object !== id) dispatch({ type: 'object-deactivated', id: previous.object });
    if ('object' in previous && previous.object === id && id !== 'cat') { close(); return; }
    activate(id);
  }, [activate, close, interaction.activeIds]);
  const onSceneEvent = useCallback((event: SceneEvent) => { if (event.type === 'object-activated') { open(event.id); return; } dispatch(event); }, [open]);
  useEffect(() => {
    const compact = window.matchMedia('(max-width: 760px), (pointer: coarse) and (hover: none)').matches;
    if (!compact) setView((previous) => previous.kind === 'closed' ? { kind: 'intro' } : previous);
  }, []);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const syncTheme = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem('portfolio:theme'); } catch { /* Storage may be unavailable. */ }
      const next = manualTheme.current ?? (isTheme(saved) ? saved : preference.matches ? 'night' : 'day');
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    syncTheme();
    preference.addEventListener('change', syncTheme);
    return () => preference.removeEventListener('change', syncTheme);
  }, []);
  const setAtmosphere = (next: Theme) => {
    manualTheme.current = next;
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem('portfolio:theme', next); } catch { /* The current session still keeps its theme. */ }
  };
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem('portfolio:ambient-sparkles'); } catch { /* Storage may be unavailable. */ }
      setAmbientSparkles(saved === null ? !motion.matches : saved === 'true');
    };
    syncPreference();
    motion.addEventListener('change', syncPreference);
    return () => motion.removeEventListener('change', syncPreference);
  }, []);
  useEffect(() => { const key = (event: KeyboardEvent) => { if (event.key === 'Escape' && current.current.kind !== 'closed') close(); }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key); }, [close]);
  return <main className="portfolio"><section className="experience" aria-label={locale === 'es' ? 'Portfolio interactivo' : 'Interactive portfolio'}>
    <a className="skip-link" href="#room-exploration" inert={modalOpen}>{locale === 'es' ? 'Ir a los objetos de la habitación' : 'Skip to room objects'}</a>
    <RoomScene onInteractionEvent={onSceneEvent} onEmptyRoomClick={close} activeObjectIds={interaction.activeIds} onMonitorPowerStateChange={setMonitorPowerState} locale={locale} inert={modalOpen} ambientSparklesEnabled={ambientSparkles} atmosphere={theme} />
    {showRoomPreferences && <div className="room-preferences" role="group" aria-label={locale === 'es' ? 'Ambiente de la habitación' : 'Room ambience'}>
    {environments.map(environment => <button key={environment.id} className="theme-toggle" data-mode={environment.id} type="button" aria-label={environment[locale]} title={environment[locale]} aria-pressed={theme===environment.id} onClick={()=>setAtmosphere(environment.id)}><InterfaceIcon name={environment.id}/></button>)}
    <button className="ambient-sparkles-toggle" type="button" aria-label={locale === 'es' ? `${ambientSparkles ? 'Desactivar' : 'Activar'} destellos ambientales` : `${ambientSparkles ? 'Disable' : 'Enable'} ambient sparkles`} aria-pressed={ambientSparkles} title={locale === 'es' ? 'Destellos ambientales' : 'Ambient sparkles'} onClick={() => { const next = !ambientSparkles; setAmbientSparkles(next); try { localStorage.setItem('portfolio:ambient-sparkles', String(next)); } catch { /* Local state remains available. */ } }}>
      <InterfaceIcon name="sparkles"/>
      <span className="visually-hidden">{ambientSparkles ? (locale === 'es' ? 'Activados' : 'On') : (locale === 'es' ? 'Desactivados' : 'Off')}</span>
    </button>
    </div>}
    <PortfolioSidebar view={view} locale={locale} onLocale={setLocale} onClose={close} />
    {(view.kind === 'intro' || view.kind === 'closed') && <VeigarGuide locale={locale} introVisible={view.kind === 'intro'} />}
    {view.kind === 'closed' && <button inert={modalOpen} className="intro-reopen" onClick={() => { close(); setView({ kind: 'intro' }); }} aria-label={locale === 'es' ? 'Abrir presentación' : 'Open introduction'}>Sol</button>}
    {view.kind === 'projects' && <ProjectsCarousel locale={locale} onClose={close} returnFocus={modalOpener} />}
    {view.kind === 'cat' && <CatGallery locale={locale} onClose={close} returnFocus={modalOpener} />}
    {view.kind === 'certifications' && <CertificationsGallery locale={locale} onClose={close} returnFocus={modalOpener} />}
    {view.kind === 'skills' && <SkillsModal locale={locale} onLocale={setLocale} onClose={close} returnFocus={modalOpener} />}
    <AnimatePresence>{view.kind === 'career' && <CareerTimeline locale={locale} onLocale={setLocale} onClose={close} />}</AnimatePresence>
    <AnimatePresence>{view.kind === 'music' && <MusicGallery locale={locale} onLocale={setLocale} onClose={close} />}</AnimatePresence>
    {view.kind === 'contact' && <ContactFooter locale={locale} onLocale={setLocale} onExited={finishClose} registerDismiss={registerContactDismiss} />}
    <p className="visually-hidden" role="status" aria-live="polite">{locale === 'es' ? `Monitor ${monitorPowerState === 'active' ? 'encendido' : 'apagado'}.` : `Monitor ${monitorPowerState === 'active' ? 'on' : 'off'}.`}</p>
  </section></main>;
}
