'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import { catPhotos } from '../src/content/cat-photos';
import type { Locale } from '../src/content/types';
import { useModalFocus } from './modal-focus';
import { CloseButton } from './program-window';
import styles from './cat-gallery.module.css';

export function CatGallery({ locale, onClose, returnFocus }: {
  locale: Locale; onClose: () => void; returnFocus: RefObject<HTMLElement | null>;
}) {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const es = locale === 'es';
  const transition = reducedMotion ? { duration: 0 } : { type: 'spring' as const, stiffness: 240, damping: 29, mass: .85 };
  useModalFocus(panel, '.room-host [aria-label^="Gato"], .room-host [aria-label^="Cat"]', returnFocus);
  useEffect(() => () => dragX.stop(), [dragX]);

  const move = (direction: number) => setActive(index => Math.max(0, Math.min(catPhotos.length - 1, index + direction)));

  return <div className={styles.backdrop} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={panel} tabIndex={-1} className={styles.gallery} role="dialog" aria-modal="true" aria-label={es ? 'Fotos de Veigar' : 'Veigar photos'}>
      <header className={styles.heading}>
        <div><h2>Veigar</h2></div>
        <CloseButton className={styles.close} onClose={onClose} label={es ? 'Cerrar galería' : 'Close gallery'} />
      </header>
      <div ref={stage} className={styles.stage} tabIndex={0} role="group"
        aria-label={es ? 'Galería de Veigar. Desliza o usa las teclas izquierda y derecha.' : 'Veigar gallery. Swipe or use the left and right arrow keys.'}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <motion.div className={styles.track} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.22} dragMomentum={false} style={{ x: dragX }}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 42 || (Math.abs(info.offset.x) > 18 && Math.abs(info.velocity.x) > 650)) move(info.offset.x < 0 ? 1 : -1);
            animate(dragX, 0, transition);
          }}>
          {catPhotos.map((src, index) => {
            const offset = index - active;
            const distance = Math.abs(offset);
            return <motion.div key={src} className={styles.photo} initial={false}
              animate={{ x: `${offset * 78}%`, rotate: offset * 5, scale: distance ? .84 : 1, opacity: distance > 1 ? 0 : 1 }}
              transition={transition} style={{ zIndex: catPhotos.length - distance, pointerEvents: distance > 1 ? 'none' : 'auto' }}
              aria-hidden={distance > 1 || undefined}>
              {distance === 0
                ? <img src={src} alt={es ? `Veigar, foto ${index + 1}` : `Veigar, photo ${index + 1}`} draggable={false} />
                : distance === 1 && <button type="button" className={styles.preview} aria-label={es ? `Ver foto ${index + 1}` : `View photo ${index + 1}`}
                  onClick={() => { setActive(index); stage.current?.focus({ preventScroll: true }); }}>
                  <img src={src} alt="" draggable={false} />
                </button>}
            </motion.div>;
          })}
        </motion.div>
      </div>
      <footer className={styles.footer}>
        <p>{es ? 'Este es Veigar, mi gato. Muerde mucho y es main jungla: te gankea como Rengar cuando menos te lo esperas.' : "This is Veigar, my cat. He bites a lot and mains jungle: he'll gank you like Rengar when you least expect it."}</p>
      </footer>
      <span className="visually-hidden" aria-live="polite">{es ? 'Foto' : 'Photo'} {active + 1} / {catPhotos.length}</span>
    </section>
  </div>;
}
