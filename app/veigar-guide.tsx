'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Locale } from '../src/content/types';
import { InterfaceIcon } from './program-window';

const messages = {
  es: ['¡Explora la habitación! Cada objeto abre una sección.', 'Pasa el cursor o usa Tab para descubrir qué hay en cada objeto.', 'En el móvil, mantén pulsado un objeto para ver qué sección abre.'],
  en: ['Explore the room! Each object opens a section.', 'Hover or use Tab to discover what each object opens.', 'On mobile, hold an object to see which section it opens.'],
};

export function VeigarGuide({ locale, introVisible }: { locale: Locale; introVisible: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [message, setMessage] = useState(0);
  const [blink, setBlink] = useState(false);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    try {
      if (!sessionStorage.getItem('portfolio:guide-seen') && window.matchMedia('(width > 760px) and (hover: hover)').matches) setExpanded(true);
      sessionStorage.setItem('portfolio:guide-seen', 'true');
    } catch { /* The guide remains available via its button. */ }
  }, []);
  useEffect(() => {
    if (!expanded || reducedMotion) return;
    let reset: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => { setBlink(true); reset = setTimeout(() => setBlink(false), 160); }, 7500);
    return () => { clearInterval(interval); clearTimeout(reset); setBlink(false); };
  }, [expanded, reducedMotion]);
  const sprite = !expanded ? 4 : blink ? 1 : message === 0 ? 2 : 3;
  return <aside className="veigar-guide" data-expanded={expanded} data-intro={introVisible} aria-label={locale==='es'?'Asistente Veigar':'Veigar guide'}>
    <button type="button" className="veigar-guide__avatar" style={{ backgroundPosition: `${sprite*25}% center` }} aria-expanded={expanded} aria-label={locale==='es'?'Consejos de Veigar':'Veigar’s tips'} onClick={()=>setExpanded(value=>!value)} />
    {expanded&&<><div className="veigar-guide__dialog"><strong>Veigar</strong><p aria-live="polite">{messages[locale][message]}</p>{message<messages[locale].length-1&&<button type="button" onClick={()=>setMessage(value=>value+1)}>{locale==='es'?'Siguiente consejo':'Next tip'} <span aria-hidden="true">→</span></button>}</div><button type="button" className="refugio-dismiss veigar-guide__close" aria-label={locale==='es'?'Ocultar consejo':'Hide tip'} onClick={()=>setExpanded(false)}><InterfaceIcon name="close"/></button></>}
  </aside>;
}
