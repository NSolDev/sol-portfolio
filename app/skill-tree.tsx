'use client';

import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { CloseButton } from './program-window';
import { useModalFocus } from './modal-focus';
import { branches, getNodes, relations, type RelationKind, type SkillNode } from '../src/skills-research/catalog';
import { connect, type Point, type Wire } from '../src/skills-research/layout';
import type { Locale } from '../src/content/types';
import styles from './skill-tree.module.css';

const featuredIds = [
  'html5', 'css3', 'javascript', 'typescript', 'tailwind-css', 'bootstrap-5', 'react', 'next-js',
  'java', 'php', 'python', 'node-js', 'wordpress', 'flask',
  'sql', 'mysql', 'postgresql', 'git-github', 'docker',
];

const visibleRelations = [
  ...relations,
  { from: 'css3', to: 'tailwind-css', kind: 'foundation' as const },
  { from: 'css3', to: 'bootstrap-5', kind: 'foundation' as const },
].filter(edge => featuredIds.includes(edge.from) && featuredIds.includes(edge.to));

const accents: Record<string, string> = {
  react: '#61dafb', javascript: '#f7df1e', typescript: '#3178c6', html5: '#e34f26',
  css3: '#639bff', python: '#ffd343', java: '#ef9d59', php: '#aab4ef',
  mysql: '#63b9d1', postgresql: '#8bb6ed', docker: '#4aa8f5',
};

const relationLabels: Record<Locale, Record<RelationKind, string>> = {
  es: { foundation: 'Fundamento', specialization: 'Especialización', complement: 'Complementariedad', dependency: 'Dependencia', cross: 'Aplicación transversal' },
  en: { foundation: 'Foundation', specialization: 'Specialization', complement: 'Complement', dependency: 'Dependency', cross: 'Cross-cutting application' },
};

export function SkillsModal({ locale, onLocale, onClose, returnFocus }: {
  locale: Locale;
  onLocale: (locale: Locale) => void;
  onClose: () => void;
  returnFocus: RefObject<HTMLElement | null>;
}) {
  const panel = useRef<HTMLElement>(null);
  useModalFocus(panel, '.room-host button[title="Lámpara de la librería"], .room-host button[title="Bookshelf lamp"]', returnFocus);

  return (
    <div className={styles.overlay} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section ref={panel} tabIndex={-1} className={styles.panel} role="dialog" aria-modal="true" aria-labelledby="skills-title">
        <header className={styles.header}>
          <h2 id="skills-title">{locale === 'es' ? 'Habilidades' : 'Skills'}</h2>
          <div className={styles.controls}>
            <div className={styles.languages} role="group" aria-label={locale === 'es' ? 'Idioma' : 'Language'}>
              {(['es', 'en'] as const).map(lang => (
                <button key={lang} type="button" aria-pressed={lang === locale} onClick={() => onLocale(lang)}>{lang.toUpperCase()}</button>
              ))}
            </div>
            <CloseButton onClose={onClose} label={locale === 'es' ? 'Cerrar habilidades' : 'Close skills'} />
          </div>
        </header>
        <SkillTree locale={locale} />
      </section>
    </div>
  );
}

function Logo({ node }: { node: SkillNode }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={styles.logo} aria-hidden="true">
      {node.icon && !failed
        ? <img src={'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/' + node.icon + '.svg'} alt="" onError={() => setFailed(true)} />
        : <span>{node.name.slice(0, 3).toUpperCase()}</span>}
    </span>
  );
}

export function SkillTree({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [wires, setWires] = useState<Wire[]>([]);
  const graph = useRef<HTMLDivElement>(null);
  const nodes = useMemo(() => {
    const catalog = getNodes(locale);
    return featuredIds.flatMap(id => catalog.filter(node => node.id === id));
  }, [locale]);
  const focus = hover ?? selected;
  const related = visibleRelations.filter(edge => edge.from === focus || edge.to === focus);
  const neighbors = new Set(related.map(edge => edge.from === focus ? edge.to : edge.from));

  useLayoutEffect(() => {
    const element = graph.current;
    if (!element) return;
    const measure = () => {
      const bounds = element.getBoundingClientRect();
      const points = new Map<string, Point>();
      element.querySelectorAll<HTMLElement>('[data-skill]').forEach(node => {
        const rect = node.getBoundingClientRect();
        points.set(node.dataset.skill!, { x: rect.left - bounds.left, y: rect.top - bounds.top, width: rect.width, height: rect.height });
      });
      setWires(visibleRelations.flatMap(edge => {
        const from = points.get(edge.from);
        const to = points.get(edge.to);
        if (!from || !to) return [];
        return [{
          id: edge.from + ':' + edge.to,
          path: connect(from, to),
          highlighted: edge.from === focus || edge.to === focus,
          cross: edge.kind === 'cross',
        }];
      }));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.querySelectorAll('[data-skill]').forEach(node => observer.observe(node));
    measure();
    return () => observer.disconnect();
  }, [focus, locale]);

  return (
        <div ref={graph} className={styles.graph}>
          <svg className={styles.wires} aria-hidden="true">
            {wires.map(wire => (
              <path key={wire.id} d={wire.path} className={[(wire.highlighted ? styles.highlight : ''), (wire.cross ? styles.cross : '')].join(' ')} />
            ))}
          </svg>
          {branches.filter(item => nodes.some(node => node.branch === item.id)).map(item => (
            <section key={item.id} className={styles.branch} data-branch={item.id}>
              <h2>{item[locale]}</h2>
              <div className={styles.nodes}>
                {nodes.filter(node => node.branch === item.id).map((node, index) => {
                  const connections = visibleRelations.filter(edge => edge.from === node.id || edge.to === node.id);
                  const description = connections.map(edge => {
                    const other = nodes.find(candidate => candidate.id === (edge.from === node.id ? edge.to : edge.from));
                    return other ? other.name + ' · ' + relationLabels[locale][edge.kind] : '';
                  }).join(', ');
                  return (
                    <button type="button" key={node.id} data-skill={node.id} className={styles.node}
                      style={{ '--node-accent': accents[node.id] ?? '#efc38b', '--order': index } as CSSProperties}
                      aria-pressed={selected === node.id}
                      aria-description={description || undefined}
                      data-related={neighbors.has(node.id) || undefined}
                      data-muted={focus !== null && node.id !== focus && !neighbors.has(node.id) || undefined}
                      onMouseEnter={() => setHover(node.id)} onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(node.id)} onBlur={() => setHover(null)}
                      onClick={() => setSelected(value => value === node.id ? null : node.id)}>
                      <Logo node={node} /><span>{node.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
  );
}
