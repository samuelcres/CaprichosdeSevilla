// Reproductor único de las audioguías (un solo <audio> para toda la app).
// Vive fuera de React para que el buscador pueda empezar a reproducir dentro del
// propio toque del huésped (requisito de iPhone) y la sección lo siga mostrando.
import { useSyncExternalStore } from 'react';
import type { Language } from '@/lib/i18n';
import { audioUrl, guideById } from '@/lib/audioguiasContent';

export interface PlayerState {
  guideId: string | null;
  lang: Language;
  playing: boolean;
  loading: boolean;
  time: number;
  duration: number;
  error: boolean;
}

// Avisa al resto de la app (p. ej. otros reproductores) de que empieza una audioguía.
export const AUDIO_PLAY_EVENT = 'cs:audio-play';

let state: PlayerState = { guideId: null, lang: 'es', playing: false, loading: false, time: 0, duration: 0, error: false };
const listeners = new Set<() => void>();
let audio: HTMLAudioElement | null = null;
let pendingSeek: number | null = null;
// Al arrastrar la barra llegan muchos saltos seguidos: solo se aplica el último.
let seekTimer: number | null = null;

function cancelSeek() {
  if (seekTimer !== null) { window.clearTimeout(seekTimer); seekTimer = null; }
}

function set(patch: Partial<PlayerState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function getAudio(): HTMLAudioElement {
  if (!audio) {
    const a = new Audio();
    a.preload = 'none';
    a.addEventListener('timeupdate', () => {
      // Mientras se busca el punto elegido, la barra no vuelve al anterior.
      if (seekTimer === null && pendingSeek === null && !a.seeking) set({ time: a.currentTime });
    });
    a.addEventListener('loadedmetadata', () => {
      if (pendingSeek !== null) { a.currentTime = pendingSeek; pendingSeek = null; }
      if (isFinite(a.duration)) set({ duration: a.duration });
    });
    a.addEventListener('play', () => set({ playing: true, error: false }));
    a.addEventListener('playing', () => set({ loading: false }));
    a.addEventListener('waiting', () => set({ loading: true }));
    a.addEventListener('pause', () => set({ playing: false, loading: false }));
    a.addEventListener('ended', () => set({ playing: false }));
    a.addEventListener('error', () => set({ playing: false, loading: false, error: !!a.getAttribute('src') }));
    audio = a;
    // Si otro reproductor de la app empieza a sonar, pausamos.
    window.addEventListener(AUDIO_PLAY_EVENT, (e) => {
      if ((e as CustomEvent).detail !== 'audioguide') a.pause();
    });
  }
  return audio;
}

export function startGuide(guideId: string, lang: Language, at = 0) {
  const guide = guideById(guideId);
  const version = guide?.audio[lang];
  if (!version) return;
  const a = getAudio();
  a.pause();
  cancelSeek();
  pendingSeek = at > 0 ? at : null;
  a.src = audioUrl(version.file);
  a.preload = 'metadata';
  set({ guideId, lang, playing: false, loading: true, time: at, duration: version.duration, error: false });
  window.dispatchEvent(new CustomEvent(AUDIO_PLAY_EVENT, { detail: 'audioguide' }));
  a.play().catch(() => set({ loading: false }));

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: version.title,
        artist: 'Rocío · Caprichos de Sevilla',
        artwork: [{ src: guide.photo, sizes: '800x533', type: 'image/webp' }],
      });
      navigator.mediaSession.setActionHandler('play', () => { a.play().catch(() => {}); });
      navigator.mediaSession.setActionHandler('pause', () => a.pause());
      navigator.mediaSession.setActionHandler('seekbackward', () => seekPlayer(state.time - 10));
      navigator.mediaSession.setActionHandler('seekforward', () => seekPlayer(state.time + 10));
      navigator.mediaSession.setActionHandler('seekto', (d) => { if (d.seekTime !== undefined) seekPlayer(d.seekTime); });
    } catch { /* algunos navegadores no lo admiten */ }
  }
}

export function togglePlayer() {
  const a = audio;
  if (!a || !a.getAttribute('src')) return;
  if (a.paused) {
    window.dispatchEvent(new CustomEvent(AUDIO_PLAY_EVENT, { detail: 'audioguide' }));
    a.play().catch(() => {});
  } else a.pause();
}

export function seekPlayer(t: number) {
  const a = audio;
  if (!a) return;
  const max = isFinite(a.duration) ? a.duration : state.duration;
  const v = Math.max(0, Math.min(max, t));
  cancelSeek();
  seekTimer = window.setTimeout(() => {
    seekTimer = null;
    if (a.readyState >= 1) a.currentTime = v; else pendingSeek = v;
  }, 120);
  set({ time: v });
}

export function closePlayer() {
  const a = audio;
  cancelSeek();
  pendingSeek = null;
  if (a) { a.pause(); a.removeAttribute('src'); a.load(); }
  set({ guideId: null, playing: false, loading: false, time: 0, error: false });
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const getSnapshot = () => state;

export function usePlayerState(): PlayerState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
