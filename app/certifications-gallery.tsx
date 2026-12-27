'use client';

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { certificationsByLocale } from '../src/content/certifications';
import type { Locale } from '../src/content/types';
import { useModalFocus } from './modal-focus';
import { CloseButton } from './program-window';
import styles from './certifications-gallery.module.css';

type SymbolName = 'degree' | 'code' | 'institution' | 'calendar' | 'web' | 'clock';

const paths: Record<SymbolName, string> = {
  degree: 'M2 9l10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v7',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  institution: 'M3 9l9-5 9 5H3Zm2 2v8m5-8v8m4-8v8m5-8v8M3 21h18',
  calendar: 'M4 6h16v15H4zM8 3v6m8-6v6M4 11h16',
  web: 'M10 14l4-4m-6 6-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m4 0 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 2',
};

function Symbol({ name }: { name: SymbolName }) {
  return <svg className={styles.symbol} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function Seal({ image, issuer }: { image?: string; issuer?: string }) {
  const [failed, setFailed] = useState(false);
  return <div className={styles.seal} aria-hidden="true"><div className={styles.sealInner}>
    {image && !failed ? <img src={image} alt="" onError={() => setFailed(true)} /> : <span>{issuer}</span>}
  </div></div>;
}

export function CertificationsGallery({ locale, onClose, returnFocus }: {
  locale: Locale; onClose: () => void; returnFocus: RefObject<HTMLElement | null>;
}) {
  const items = certificationsByLocale[locale];
  const [active, setActive] = useState(0);
  const [layer, setLayer] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusHeading = useRef(false);
  const es = locale === 'es';
  useModalFocus(panel, '.room-host button[title="Mochila"], .room-host button[title="Backpack"]', returnFocus);

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus({ preventScroll: true });
      focusHeading.current = false;
    }
  }, [active]);

  const select = (index: number) => {
    if (index === active) return;
    setActive(index);
    setLayer(value => value + 1);
  };
  return <div className={styles.backdrop} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={panel} tabIndex={-1} className={styles.modal} role="dialog" aria-modal="true" aria-label={es ? 'Certificaciones' : 'Certifications'}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          focusHeading.current = true;
          select((active + (event.key === 'ArrowLeft' ? -1 : 1) + items.length) % items.length);
        }
      }}>
      <CloseButton className={styles.close} onClose={onClose} label={es ? 'Cerrar certificaciones' : 'Close certifications'} />
      <div className={styles.fan}>
        {items.map((item, index) => {
          const rank = (index - active + items.length) % items.length;
          const current = rank === 0;
          const kind = item.type === 'qualification' ? (es ? 'Titulación oficial' : 'Formal qualification') : (es ? 'Curso completado con certificado' : 'Completed course with certificate');
          return <article key={index} className={styles.card} data-active={current}
            style={{ '--rank': rank, zIndex: current ? 10 + layer : items.length - rank } as CSSProperties}>
            <div className={styles.cardContent} aria-hidden={!current}>
              <header className={styles.cardHeader}>
                <h3 ref={current ? heading : undefined} tabIndex={current ? -1 : undefined}>{item.name}</h3>
                <Symbol name={index === 0 ? 'code' : 'degree'} />
              </header>
              <div className={styles.body}>
                <div className={styles.details}>
                  <p><Symbol name="degree" /><span>{kind}</span></p>
                  {item.issuer && <p><Symbol name="institution" /><span>{item.issuer}</span></p>}
                  {item.website && <p><Symbol name="web" /><span><a href={item.website} target="_blank" rel="noopener noreferrer" tabIndex={current ? 0 : -1}>Web · {new URL(item.website).hostname.replace(/^www\./, '')} ↗</a></span></p>}
                  <p><Symbol name="calendar" /><span>{item.date ?? (es ? 'Fecha no indicada' : 'Date not provided')}</span></p>
                  {item.hours && <p><Symbol name="clock" /><span>{item.hours} h</span></p>}
                </div>
                <Seal key={item.image} image={item.image} issuer={item.issuer} />
              </div>
            </div>
            {!current && <button className={styles.selectCard} type="button" aria-label={`${es ? 'Seleccionar' : 'Select'} ${item.name}`}
              onClick={() => { focusHeading.current = true; select(index); }}>
              <span className={styles.edgeNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </button>}
          </article>;
        })}
      </div>
    </section>
  </div>;
}
