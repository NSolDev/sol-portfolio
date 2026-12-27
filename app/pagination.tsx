'use client';

import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import type { Locale } from '../src/content/types';
import { careerCapacity } from './career-capacity';

export function useResponsivePageSize(mobile = 1, tablet = 2, desktop = 4) {
  const [size, setSize] = useState(tablet);
  useEffect(() => {
    const update = () => setSize(window.innerWidth < 640 || window.innerHeight < 520 ? mobile : window.innerWidth < 1100 || window.innerHeight < 680 ? tablet : desktop);
    update();
    window.addEventListener('resize', update);
    window.visualViewport?.addEventListener('resize', update);
    return () => {
      window.removeEventListener('resize', update);
      window.visualViewport?.removeEventListener('resize', update);
    };
  }, [desktop, mobile, tablet]);
  return size;
}

export function useCareerPageCapacity(elementRef: RefObject<HTMLElement | null>) {
  const [capacity, setCapacity] = useState({ columns: 1, pageSize: 2 });
  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    const update = () => {
      const grid = element.querySelector<HTMLElement>('.career-cards');
      if (!grid) return;
      const style = getComputedStyle(grid);
      const pageStyle = getComputedStyle(element);
      const width = element.clientWidth - parseFloat(pageStyle.paddingLeft) - parseFloat(pageStyle.paddingRight);
      const height = element.clientHeight - parseFloat(pageStyle.paddingTop) - parseFloat(pageStyle.paddingBottom);
      const next = careerCapacity(width, height, parseFloat(style.columnGap) || 0, parseFloat(style.rowGap) || 0);
      setCapacity((current) => current.columns === next.columns && current.pageSize === next.pageSize ? current : next);
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    window.addEventListener('resize', update);
    window.visualViewport?.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      window.visualViewport?.removeEventListener('resize', update);
    };
  }, [elementRef]);
  return capacity;
}

export function PaginationControls({ page, pageCount, onPageChange, locale, label }: {
  page: number; pageCount: number; onPageChange: (page: number) => void; locale: Locale; label: string;
}) {
  if (pageCount < 2) return null;
  const es = locale === 'es';
  return <nav className="pagination" aria-label={label}>
    <button type="button" onClick={() => onPageChange(Math.max(0, page - 1))} disabled={page === 0} aria-label={es ? 'Página anterior' : 'Previous page'}>←</button>
    <span aria-live="polite">{page + 1} / {pageCount}</span>
    {pageCount <= 6 && <span className="pagination__dots">{Array.from({ length: pageCount }, (_, index) => <button key={index} type="button" className={index === page ? 'is-active' : ''} onClick={() => onPageChange(index)} aria-label={`${es ? 'Página' : 'Page'} ${index + 1}`} aria-current={index === page ? 'page' : undefined} />)}</span>}
    <button type="button" onClick={() => onPageChange(Math.min(pageCount - 1, page + 1))} disabled={page === pageCount - 1} aria-label={es ? 'Página siguiente' : 'Next page'}>→</button>
  </nav>;
}
