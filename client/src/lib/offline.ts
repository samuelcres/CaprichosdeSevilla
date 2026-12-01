// Registro del service worker (modo sin conexión) y aviso de «Añadir a pantalla de inicio».
let deferredPrompt: any = null;
const listeners = new Set<() => void>();
export const onInstallChange = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export const canPromptInstall = () => !!deferredPrompt;
export async function promptInstall() {
  if (!deferredPrompt) return false;
  deferredPrompt.prompt();
  const r = await deferredPrompt.userChoice.catch(() => null);
  deferredPrompt = null; listeners.forEach((f) => f());
  return r?.outcome === 'accepted';
}

function sendLoadedToCache() {
  const sw = navigator.serviceWorker?.controller;
  if (!sw) return;
  const urls = performance.getEntriesByType('resource')
    .map((e) => e.name)
    .filter((u) => u.startsWith(location.origin) && (u.includes('/assets/') || u.includes('/audio/rocio/')));
  sw.postMessage({ type: 'cache-urls', urls: Array.from(new Set(urls)) });
}

export function setupOffline(preload: () => void) {
  if (typeof window === 'undefined') return;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; listeners.forEach((f) => f()); });
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready).then(() => {
      const idle = (window as any).requestIdleCallback || ((f: () => void) => setTimeout(f, 1500));
      idle(() => {
        preload();
        setTimeout(sendLoadedToCache, 4000);
      });
    }).catch(() => { /* sin modo offline */ });
    navigator.serviceWorker.addEventListener('controllerchange', () => setTimeout(sendLoadedToCache, 1000));
  });
}

export const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || (navigator as any).standalone === true;
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
