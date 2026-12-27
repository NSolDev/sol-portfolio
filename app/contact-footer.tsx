'use client';

import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'motion/react';
import { profiles } from '../src/content/profile';
import { socialsByLocale } from '../src/content/socials';
import type { Locale } from '../src/content/types';
import { PanelClose } from './program-window';
import windowStyles from './program-window.module.css';

function ContactIcon({ name }: { name: 'email' | 'github' | 'linkedin' | 'cv' }) {
  if (name === 'linkedin') return <span className="contact-footer__linkedin" aria-hidden="true">in</span>;
  if (name === 'github') return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 2.4a9.6 9.6 0 0 0-3.04 18.7c.48.09.66-.2.66-.46v-1.7c-2.68.58-3.25-1.14-3.25-1.14-.44-1.11-1.07-1.4-1.07-1.4-.88-.6.07-.59.07-.59.97.07 1.48 1 1.48 1 .87 1.48 2.27 1.05 2.82.8.09-.62.34-1.05.62-1.29-2.14-.24-4.39-1.07-4.39-4.76 0-1.05.38-1.91 1-2.58-.1-.25-.43-1.22.1-2.55 0 0 .82-.26 2.64.98a9.2 9.2 0 0 1 4.8 0c1.83-1.24 2.64-.98 2.64-.98.53 1.33.2 2.3.1 2.55.63.67 1 1.53 1 2.58 0 3.7-2.25 4.51-4.4 4.75.35.3.66.88.66 1.77v2.56c0 .25.18.55.67.45A9.6 9.6 0 0 0 12 2.4Z" /></svg>;
  if (name === 'cv') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.75h8l4.25 4.3v14.2H6zM14 3v4.5h4.1M9 12h6m-6 3h6m-6 3h4" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}

export function ContactFooter({ locale, onLocale, onExited, registerDismiss }: { locale: Locale; onLocale: (locale: Locale) => void; onExited: () => void; registerDismiss: (dismiss: () => void) => void }) {
  const layer = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const closing = useRef(false);
  const onExitedRef = useRef(onExited);
  onExitedRef.current = onExited;
  const reducedMotion = useReducedMotion();
  const dismiss = useCallback(() => {
    if (closing.current || !panel.current || !layer.current) return;
    closing.current = true;
    const duration = reducedMotion ? 0 : .3;
    gsap.to(layer.current, { opacity: 0, duration, ease: 'power1.in' });
    gsap.to(panel.current, { yPercent: 140, opacity: 0, duration, ease: 'power2.in', onComplete: () => onExitedRef.current() });
  }, [reducedMotion]);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (layer.current && panel.current) {
      panel.current.focus({ preventScroll: true });
      const duration = reducedMotion ? 0 : .3;
      gsap.fromTo(layer.current, { opacity: 0 }, { opacity: 1, duration: reducedMotion ? 0 : .24, ease: 'power1.out' });
      gsap.fromTo(panel.current, { yPercent: 140 }, { yPercent: 0, duration, ease: reducedMotion ? 'none' : 'power3.out' });
    }
    registerDismiss(dismiss);
    return () => {
      gsap.killTweensOf([layer.current, panel.current]);
      registerDismiss(() => {});
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [dismiss, reducedMotion, registerDismiss]);

  const [email, github, linkedin] = socialsByLocale[locale];
  const cvUrl = profiles[locale].cvUrl;
  const labels = locale === 'es'
    ? { title: 'Contacto', email: 'Email', cv: 'Descargar CV', close: 'Cerrar contacto' }
    : { title: 'Contact', email: 'Email', cv: 'Download CV', close: 'Close contact' };
  const contacts = [
    { title: labels.email, detail: email.handle, href: email.href, icon: 'email' as const, external: false },
    { title: 'GitHub', detail: github.handle, href: github.href, icon: 'github' as const, external: true },
    { title: 'LinkedIn', detail: linkedin.handle, href: linkedin.href, icon: 'linkedin' as const, external: true },
  ];

  return <div ref={layer} className={`contact-footer-layer ${windowStyles.layer}`} onPointerDown={(event) => { if (event.target === layer.current) dismiss(); }}>
    <section ref={panel} tabIndex={-1} className={`contact-footer ${windowStyles.contact} ${windowStyles.window}`} role="dialog" aria-modal="false" aria-label={labels.title}>
      <PanelClose onClose={dismiss} label={labels.close} />
      <div className={windowStyles.scrollBody}>
      <div className="locale-switch contact-footer__locale" role="group" aria-label={locale === 'es' ? 'Idioma' : 'Language'}><button type="button" aria-pressed={locale === 'es'} onClick={() => onLocale('es')}>ES</button><button type="button" aria-pressed={locale === 'en'} onClick={() => onLocale('en')}>EN</button></div>
      <header className="contact-footer__heading"><h2>{labels.title}</h2></header>
      <div className="contact-footer__content">
        <div className="contact-footer__cards">
          {contacts.map((contact) => <a className="contact-footer__card" href={contact.href} key={contact.title} target={contact.external ? '_blank' : undefined} rel={contact.external ? 'noreferrer' : undefined}>
            <span className="contact-footer__icon"><ContactIcon name={contact.icon} /></span><span className="contact-footer__card-copy"><strong>{contact.title}</strong><small>{contact.detail}</small></span>{contact.external && <span className="contact-footer__arrow" aria-hidden="true">↗</span>}
          </a>)}
          {cvUrl ? <a className="contact-footer__card" href={cvUrl} download><span className="contact-footer__icon"><ContactIcon name="cv" /></span><span className="contact-footer__card-copy"><strong>{labels.cv}</strong></span><span className="contact-footer__arrow" aria-hidden="true">↓</span></a>
            : <span className="contact-footer__card contact-footer__card--disabled" aria-disabled="true"><span className="contact-footer__icon"><ContactIcon name="cv" /></span><span className="contact-footer__card-copy"><strong>{labels.cv}</strong><small>{locale === 'es' ? 'No disponible' : 'Unavailable'}</small></span></span>}
        </div>
        <svg className="contact-footer__cat" viewBox="0 0 24 24" aria-hidden="true" shapeRendering="crispEdges"><path fill="#27243e" d="M3 3h3v2h2v3h8V5h2V3h3v15h-2v2H5v-2H3z"/><path fill="#9180bd" d="M5 6h2v3H5zm12 0h2v3h-2z"/><path fill="#ffd365" d="M6 12h4v3H6zm8 0h4v3h-4z"/><path fill="#ee9eaa" d="M11 16h2v2h-2z"/></svg>
      </div>
      </div>
    </section>
  </div>;
}
