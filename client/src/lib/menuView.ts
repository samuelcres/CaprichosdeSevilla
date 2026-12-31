import type { Language } from '@/lib/i18n';

// Dos formas de ver el menú principal: una lista con todo (list) o una sección cada vez (scroll).
// Al abrir la guía se empieza siempre por la lista; si el huésped cambia, se recuerda solo mientras no cierre la pestaña
// (Samuel, 31 dic 2026: antes quedaba guardado en el móvil y la siguiente guía se abría en modo scroll).
export type MenuView = 'list' | 'scroll';

const VIEW_KEY = 'cs.menuView';
const CHAPTER_KEY = 'cs_menu_chapter';

// 'grid' eran las seis tarjetas, sustituidas por la lista: quien las eligió ve ahora la lista.
const toView = (v: string | null): MenuView | null =>
  v === 'scroll' ? 'scroll' : v === 'list' || v === 'lista' || v === 'grid' ? 'list' : null;

// La vista del enlace (?vista=scroll o ?vista=lista) cuenta como elección del huésped, así se conserva al volver de una sección.
// Se lee al cargar, antes de que la redirección a /menu quite los parámetros.
let current: MenuView = (() => {
  const fromUrl = toView(new URLSearchParams(window.location.search).get('vista'));
  if (fromUrl) { store(fromUrl); return fromUrl; }
  try { localStorage.removeItem(VIEW_KEY); return toView(sessionStorage.getItem(VIEW_KEY)) ?? 'list'; } catch { return 'list'; }
})();

function store(view: MenuView) { try { sessionStorage.setItem(VIEW_KEY, view); } catch { /* */ } }

export function getMenuView(): MenuView { return current; }
export function saveMenuView(view: MenuView) { current = view; store(view); }

// Sección desde la que se salió, para volver al mismo punto del recorrido.
export function rememberChapter(id: string) { try { sessionStorage.setItem(CHAPTER_KEY, id); } catch { /* */ } }
export function takeChapter(): string | null {
  try { const id = sessionStorage.getItem(CHAPTER_KEY); sessionStorage.removeItem(CHAPTER_KEY); return id; } catch { return null; }
}

export const VIEW_LABEL: Record<Language, { toScroll: string; toList: string; list: string; open: string; up: string; down: string }> = {
  es: { toScroll: '¿Prefieres ir sección a sección?', toList: 'Ver todo en una lista', list: 'Lista', open: 'Abrir', up: 'Sección anterior', down: 'Sección siguiente' },
  en: { toScroll: 'Prefer one section at a time?', toList: 'See everything as a list', list: 'List', open: 'Open', up: 'Previous section', down: 'Next section' },
  fr: { toScroll: 'Plutôt une section à la fois ?', toList: 'Tout voir en liste', list: 'Liste', open: 'Ouvrir', up: 'Section précédente', down: 'Section suivante' },
  de: { toScroll: 'Lieber Schritt für Schritt?', toList: 'Alles als Liste', list: 'Liste', open: 'Öffnen', up: 'Vorheriger Bereich', down: 'Nächster Bereich' },
  it: { toScroll: 'Preferisci una sezione alla volta?', toList: 'Vedi tutto in un elenco', list: 'Elenco', open: 'Apri', up: 'Sezione precedente', down: 'Sezione successiva' },
  zh: { toScroll: '想逐项浏览吗？', toList: '以列表查看全部', list: '列表', open: '打开', up: '上一项', down: '下一项' },
  pl: { toScroll: 'Wolisz sekcja po sekcji?', toList: 'Zobacz wszystko na liście', list: 'Lista', open: 'Otwórz', up: 'Poprzednia sekcja', down: 'Następna sekcja' },
  pt: { toScroll: 'Prefere uma seção de cada vez?', toList: 'Ver tudo em uma lista', list: 'Lista', open: 'Abrir', up: 'Seção anterior', down: 'Próxima seção' },
};
