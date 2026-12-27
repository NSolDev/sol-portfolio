'use client';

import { useEffect, type RefObject } from 'react';

export function useModalFocus(panel: RefObject<HTMLElement | null>, fallbackSelector: string, returnFocus?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    const previousFocus = document.activeElement instanceof HTMLElement && document.activeElement !== document.body
      ? document.activeElement
      : null;
    element.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const focusable = [...element.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), iframe, [tabindex]:not([tabindex="-1"])')]
        .filter((item) => item.tabIndex >= 0 && !item.closest('[inert], [aria-hidden="true"]') && item.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) { event.preventDefault(); element.focus(); }
      else if (event.shiftKey && (!element.contains(document.activeElement) || document.activeElement === element || document.activeElement === first)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (!element.contains(document.activeElement) || document.activeElement === last)) {
        event.preventDefault(); first.focus();
      }
    };
    element.addEventListener('keydown', onKeyDown);
    return () => {
      element.removeEventListener('keydown', onKeyDown);
      if (element.isConnected) return;
      const opener = returnFocus?.current;
      const target = opener?.isConnected && !opener.closest('[inert]')
        ? opener
        : previousFocus?.isConnected && !previousFocus.closest('[inert]')
          ? previousFocus
          : document.querySelector<HTMLElement>(fallbackSelector);
      target?.focus({ preventScroll: true });
      if (target && document.activeElement !== target) document.querySelector<HTMLElement>('.intro-reopen')?.focus({ preventScroll: true });
      if (returnFocus && returnFocus.current === target) returnFocus.current = null;
    };
  }, [fallbackSelector, panel, returnFocus]);
}
