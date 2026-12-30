// Wifi del apartamento, solo para huéspedes. En el código va cifrado (wifi.sealed.json, AES-GCM):
// se abre en el móvil con la clave del enlace (?acceso=), también sin conexión.
// Los enlaces anteriores a la clave lo piden a /api/wifi (ver functions/api/wifi.ts).
import type { Apartment } from '@/lib/i18n';
import { guestKey, isGuest } from '@/lib/guestAccess';
import sealed from '@/lib/wifi.sealed.json';

export interface Wifi { ssid: string; password: string }

const CACHE = 'cs_wifi_';
const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const valid = (w: any): w is Wifi => typeof w?.ssid === 'string' && typeof w?.password === 'string';

async function unseal(apartment: Apartment, key: string): Promise<Wifi | null> {
  try {
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
    const k = await crypto.subtle.importKey('raw', hash, 'AES-GCM', false, ['decrypt']);
    const { iv, data } = sealed[apartment];
    const w = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(iv) }, k, bytes(data))));
    return valid(w) ? w : null;
  } catch { return null; } // clave antigua o de otra web
}

/** Falla si no hay conexión; null si contesta 410 (transición terminada). */
async function fetchLegacy(apartment: Apartment): Promise<Wifi | null> {
  const r = await fetch(`/api/wifi?apartment=${apartment}`, { cache: 'no-store' });
  if (r.status === 410) return null;
  const w = await r.json(); // mientras se publica una versión, Cloudflare puede contestar con la portada: falla y se reintenta
  if (!valid(w)) throw new Error(`wifi ${r.status}`);
  return w;
}

const known: Partial<Record<Apartment, Wifi>> = {};
/** El wifi, si ya se ha cargado en esta visita (para el buscador). */
export const knownWifi = (apartment: Apartment): Wifi | null => (isGuest() && known[apartment]) || null;

export async function loadWifi(apartment: Apartment): Promise<Wifi | null> {
  if (!isGuest()) return null;
  const key = guestKey();
  let w = key ? await unseal(apartment, key) : null;
  if (!w) {
    try {
      w = await fetchLegacy(apartment).catch(() => new Promise<void>((ok) => setTimeout(ok, 1500)).then(() => fetchLegacy(apartment)));
      try {
        if (w) localStorage.setItem(CACHE + apartment, JSON.stringify(w));
        else localStorage.removeItem(CACHE + apartment); // no enseñar una clave que ya no vale
      } catch { /* sin almacenamiento */ }
    } catch {
      // Sin cobertura: la última que se vio en este móvil.
      try { const c = JSON.parse(localStorage.getItem(CACHE + apartment) || 'null'); if (valid(c)) w = c; } catch { /* */ }
    }
  }
  if (w) known[apartment] = w;
  return w;
}
