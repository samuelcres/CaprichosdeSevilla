import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Volume2, VolumeX } from 'lucide-react';
import HostCharacter from '@/components/HostCharacter';
import { HOST, HOST_STEPS } from '@/lib/hostTourContent';
import type { Apartment, Language } from '@/lib/i18n';

const SEEN_KEY = 'cs_host_seen_v1';

export function hostTourSeen(): boolean {
  try { return localStorage.getItem(SEEN_KEY) === '1'; } catch { return true; }
}
function markSeen() {
  try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* */ }
}

// Voz: la síntesis de voz del propio navegador, en el idioma de la app.
const SOUND_KEY = 'cs_host_sound';
const SPEECH_LANG: Record<Language, string> = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', zh: 'zh-CN' };
const FEMALE_HINTS = /(female|mujer|m[oó]nica|paulina|helena|elvira|lucia|laura|marisol|samantha|serena|kate|karen|moira|tessa|libby|sonia|susan|amelie|am[eé]lie|audrey|aurelie|julie|denise|anna|petra|katja|vicki|alice|elsa|federica|isabella|ting|mei|xiaoxiao|xiaoyi|huihui|yaoyao|li-mu|sin-ji)/i;
const MALE_HINTS = /(male|jorge|diego|juan|pablo|alvaro|daniel|thomas|oliver|arthur|fred|alex|nicolas|henri|markus|hans|conrad|stefan|luca|diego|cosimo|kangkang|yunxi|yunyang)/i;

const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

function pickVoice(lang: Language): SpeechSynthesisVoice | undefined {
  const all = window.speechSynthesis.getVoices();
  const code = SPEECH_LANG[lang];
  const base = code.slice(0, 2);
  const exact = all.filter((v) => v.lang.replace('_', '-').toLowerCase() === code.toLowerCase());
  const same = all.filter((v) => v.lang.toLowerCase().startsWith(base));
  for (const pool of [exact, same]) {
    const female = pool.find((v) => FEMALE_HINTS.test(v.name) && !/\bmale\b/i.test(v.name));
    if (female) return female;
    const notMale = pool.find((v) => !MALE_HINTS.test(v.name));
    if (notMale) return notMale;
    if (pool[0]) return pool[0];
  }
  return undefined;
}

function readSound(): boolean {
  try { return localStorage.getItem(SOUND_KEY) === '1'; } catch { return false; }
}

interface Props {
  open: boolean;
  onClose: () => void;
  apartment: Apartment;
  lang: Language;
}

type Rect = { top: number; left: number; width: number; height: number };

export default function HostTour({ open, onClose, apartment, lang }: Props) {
  const H = HOST[lang] || HOST.en;
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [shown, setShown] = useState(0); // letras ya «dichas»
  const [sound, setSound] = useState(readSound);
  const [voiceTalking, setVoiceTalking] = useState(false);
  const speechOk = canSpeak();

  const step = HOST_STEPS[i];
  const aptName = apartment === 'ibarra' ? 'Capricho de Ibarra' : 'Capricho de Quevedo';
  const text = (step.id === 'wifi' && apartment === 'ibarra' ? H.wifiIbarra : H.steps[step.id]).replace('{apt}', aptName);
  const isLast = i === HOST_STEPS.length - 1;
  const speaking = shown < text.length || voiceTalking;

  useEffect(() => { if (open) setI(0); }, [open]);

  // Efecto máquina de escribir: Rocío «habla» mientras aparece el texto.
  useEffect(() => {
    if (!open) return;
    setShown(0);
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setShown(text.length); return; }
    const id = window.setInterval(() => {
      setShown((n) => {
        if (n >= text.length) { window.clearInterval(id); return n; }
        return n + 1;
      });
    }, 24);
    return () => window.clearInterval(id);
  }, [open, i, text]);

  const speak = useCallback((t: string) => {
    if (!canSpeak()) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = SPEECH_LANG[lang] || 'en-GB';
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.rate = lang === 'zh' ? 0.95 : 1;
    u.pitch = 1.08;
    u.onstart = () => setVoiceTalking(true);
    u.onend = () => setVoiceTalking(false);
    u.onerror = () => setVoiceTalking(false);
    synth.speak(u);
  }, [lang]);

  // Lee en voz alta cada paso si el sonido está activado.
  useEffect(() => {
    if (!open || !sound || !speechOk) return;
    const t = window.setTimeout(() => speak(text), 150);
    return () => window.clearTimeout(t);
  }, [open, i, text, sound, speechOk, speak]);

  // Algunas voces se cargan tarde: no hace falta esperar, pero se refrescan.
  useEffect(() => {
    if (!speechOk) return;
    const synth = window.speechSynthesis;
    synth.getVoices();
    const h = () => synth.getVoices();
    synth.addEventListener?.('voiceschanged', h);
    return () => synth.removeEventListener?.('voiceschanged', h);
  }, [speechOk]);

  useEffect(() => {
    if (!open && speechOk) { window.speechSynthesis.cancel(); setVoiceTalking(false); }
    return () => { if (speechOk) window.speechSynthesis.cancel(); };
  }, [open, speechOk]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const on = !sound;
    setSound(on);
    try { localStorage.setItem(SOUND_KEY, on ? '1' : '0'); } catch { /* */ }
    if (on) speak(text); // dentro del toque: así el móvil permite el audio
    else { window.speechSynthesis.cancel(); setVoiceTalking(false); }
  };

  const measure = useCallback(() => {
    if (!step.target) { setRect(null); return; }
    const el = document.querySelector(step.target) as HTMLElement | null;
    if (!el) { setRect(null); return; }
    const r = el.getBoundingClientRect();
    setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
  }, [step.target]);

  useLayoutEffect(() => {
    if (!open) return;
    const el = step.target ? (document.querySelector(step.target) as HTMLElement | null) : null;
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight - 10) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    measure();
    const t = window.setTimeout(measure, 380);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [open, i, measure, step.target]);

  const close = () => { if (speechOk) window.speechSynthesis.cancel(); markSeen(); onClose(); };
  const next = () => {
    if (shown < text.length) { setShown(text.length); return; }
    if (isLast) close(); else setI(i + 1);
  };

  if (!open || typeof document === 'undefined') return null;

  // Rocío se coloca en la mitad de la pantalla opuesta a lo que señala.
  const targetCenter = rect ? rect.top + rect.height / 2 : 0;
  const atTop = !!rect && targetCenter > window.innerHeight * 0.5;
  const pad = 6;

  return createPortal(
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label={H.name} data-testid="host-tour">
      {/* Fondo oscuro con hueco sobre el elemento señalado */}
      {rect ? (
        <div
          className="absolute rounded-2xl ring-4 ring-primary transition-all duration-300 ease-out pointer-events-none"
          style={{
            top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2,
            boxShadow: '0 0 0 9999px rgba(20,12,8,0.62)',
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-[rgba(20,12,8,0.62)]" />
      )}
      <div className="absolute inset-0" onClick={next} />

      <button
        type="button"
        onClick={close}
        className="absolute top-3 right-3 z-10 rounded-full bg-white/95 text-foreground shadow px-3 py-1.5 text-sm font-semibold flex items-center gap-1"
        data-testid="button-host-skip"
      >
        {H.skip}<X className="w-4 h-4" />
      </button>

      <div
        key={atTop ? 'top' : 'bottom'}
        className={`absolute inset-x-0 px-3 flex justify-center pointer-events-none animate-in fade-in duration-300 ${atTop ? 'top-12 slide-in-from-top-4' : 'bottom-3 slide-in-from-bottom-4'}`}
      >
        <div className={`w-full max-w-md flex items-end gap-1 pointer-events-auto ${atTop ? 'flex-row' : 'flex-row'}`}>
          <HostCharacter speaking={speaking} waving={step.id === 'welcome' || step.id === 'end'} className="w-28 h-[140px] sm:w-36 sm:h-44 shrink-0 -mr-2 drop-shadow-xl" />
          <div className="relative flex-1 mb-4 rounded-2xl bg-white text-[#2b1a12] shadow-2xl p-3.5" onClick={next}>
            <span className="absolute -left-2 bottom-6 w-4 h-4 bg-white rotate-45" aria-hidden />
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">{H.name}</p>
              {speechOk && (
                <button
                  type="button"
                  onClick={toggleSound}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold border transition-colors ${sound ? 'bg-primary text-primary-foreground border-primary' : 'bg-primary/10 text-primary border-primary/20 animate-pulse'}`}
                  aria-pressed={sound}
                  data-testid="button-host-sound"
                >
                  {sound ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  {sound ? H.mute : H.listen}
                </button>
              )}
            </div>
            <p className="text-[15px] leading-snug min-h-[4.5rem]" aria-live="polite">
              {text.slice(0, shown)}
              <span className="invisible">{text.slice(shown)}</span>
            </p>
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex gap-1" aria-hidden>
                {HOST_STEPS.map((s, k) => (
                  <span key={s.id} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-4 bg-primary' : 'w-1.5 bg-primary/25'}`} />
                ))}
              </div>
              <div className="flex gap-1.5">
                {i > 0 && (
                  <button type="button" onClick={(e) => { e.stopPropagation(); setI(i - 1); }} className="rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground" data-testid="button-host-back">
                    {H.back}
                  </button>
                )}
                <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow" data-testid="button-host-next">
                  {i === 0 ? H.start : isLast ? H.finish : H.next}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
