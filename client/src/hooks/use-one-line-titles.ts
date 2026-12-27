import { useLayoutEffect, useRef } from 'react';

const MIN_PX = 14;
const MAX_PX = 22;
const MAX_PX_DESKTOP = 28;

/**
 * Da a todos los títulos marcados con [data-fit-title] el mismo tamaño de letra:
 * el mayor con el que el más largo cabe en una sola línea.
 * Por debajo de MIN_PX se deja que el título pase a dos líneas.
 */
export function useOneLineTitles<T extends HTMLElement>(textKey: string) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const fit = () => {
      const titles = Array.from(root.querySelectorAll<HTMLElement>('[data-fit-title]'));
      const max = window.matchMedia('(min-width: 640px)').matches ? MAX_PX_DESKTOP : MAX_PX;
      let size = max;
      for (const el of titles) {
        const available = el.clientWidth;
        if (!available) continue;
        el.style.fontSize = `${max}px`;
        el.style.whiteSpace = 'nowrap';
        const range = document.createRange();
        range.selectNodeContents(el);
        const needed = range.getBoundingClientRect().width;
        el.style.whiteSpace = '';
        // 1 px de margen para que el redondeo no parta la línea.
        if (needed > 0) size = Math.min(size, (max * (available - 1)) / needed);
      }
      size = Math.max(MIN_PX, Math.floor(size * 10) / 10);
      for (const el of titles) el.style.fontSize = `${size}px`;
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(root);
    let active = true;
    document.fonts?.ready.then(() => { if (active) fit(); });
    return () => { active = false; observer.disconnect(); };
  }, [textKey]);

  return ref;
}
