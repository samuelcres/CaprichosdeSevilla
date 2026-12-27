import type { Language } from '@/lib/i18n';

// Dos formas de ver el menú principal: todo en una pantalla (grid) o una sección cada vez (scroll).
// Se empieza por el scroll; el huésped puede cambiar y se recuerda su elección.
export type MenuView = 'grid' | 'scroll';

const VIEW_KEY = 'cs.menuView';
const CHAPTER_KEY = 'cs_menu_chapter';

const isView = (v: unknown): v is MenuView => v === 'grid' || v === 'scroll';

// La vista del enlace (?vista=scroll) cuenta como elección del huésped, así se conserva al volver de una sección.
// Se lee al cargar, antes de que la redirección a /menu quite los parámetros.
let current: MenuView = (() => {
  const fromUrl = new URLSearchParams(window.location.search).get('vista');
  if (isView(fromUrl)) { store(fromUrl); return fromUrl; }
  try { const v = localStorage.getItem(VIEW_KEY); return isView(v) ? v : 'scroll'; } catch { return 'scroll'; }
})();

function store(view: MenuView) { try { localStorage.setItem(VIEW_KEY, view); } catch { /* */ } }

export function getMenuView(): MenuView { return current; }
export function saveMenuView(view: MenuView) { current = view; store(view); }

// Sección desde la que se salió, para volver al mismo punto del recorrido.
export function rememberChapter(id: string) { try { sessionStorage.setItem(CHAPTER_KEY, id); } catch { /* */ } }
export function takeChapter(): string | null {
  try { const id = sessionStorage.getItem(CHAPTER_KEY); sessionStorage.removeItem(CHAPTER_KEY); return id; } catch { return null; }
}

export const VIEW_LABEL: Record<Language, { toScroll: string; toGrid: string; open: string }> = {
  es: { toScroll: '¿Prefieres ir sección a sección?', toGrid: 'Ver todo en una pantalla', open: 'Abrir' },
  en: { toScroll: 'Prefer one section at a time?', toGrid: 'See everything on one screen', open: 'Open' },
  fr: { toScroll: 'Plutôt une section à la fois ?', toGrid: 'Tout voir sur un écran', open: 'Ouvrir' },
  de: { toScroll: 'Lieber Schritt für Schritt?', toGrid: 'Alles auf einen Blick', open: 'Öffnen' },
  it: { toScroll: 'Preferisci una sezione alla volta?', toGrid: 'Vedi tutto in una schermata', open: 'Apri' },
  zh: { toScroll: '想逐项浏览吗？', toGrid: '在一屏内查看全部', open: '打开' },
  pl: { toScroll: 'Wolisz sekcja po sekcji?', toGrid: 'Zobacz wszystko na jednym ekranie', open: 'Otwórz' },
  pt: { toScroll: 'Prefere uma seção de cada vez?', toGrid: 'Ver tudo em uma tela', open: 'Abrir' },
};
