import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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
const SPEECH_LANG: Record<Language, string> = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', zh: 'zh-CN', pl: 'pl-PL', pt: 'pt-BR' };
// Voces femeninas conocidas en iPhone/Mac, Windows/Edge, Chrome y Android, por orden de preferencia.
const FEMALE_VOICES: Record<Language, string[]> = {
  es: ['mónica', 'monica', 'paulina', 'marisol', 'isabela', 'elvira', 'helena', 'laura', 'lucia', 'ximena', 'dalia', 'sabina', 'google español', 'es-es-x-eea', 'es-es-x-eec', 'es-us-x-esc', 'sandy', 'shelley', 'flo'],
  en: ['kate', 'serena', 'martha', 'stephanie', 'sonia', 'libby', 'hazel', 'susan', 'samantha', 'karen', 'moira', 'tessa', 'zira', 'aria', 'jenny', 'google uk english female', 'google us english', 'en-gb-x-gba', 'en-gb-x-gbc', 'en-gb-x-gbg', 'en-us-x-sfg', 'en-us-x-tpc', 'sandy', 'shelley', 'flo'],
  fr: ['amélie', 'amelie', 'audrey', 'aurélie', 'aurelie', 'marie', 'denise', 'julie', 'hortense', 'eloise', 'sylvie', 'google français', 'fr-fr-x-fra', 'fr-fr-x-frc', 'fr-fr-x-vlf', 'sandy', 'shelley', 'flo'],
  de: ['anna', 'petra', 'helena', 'katja', 'hedda', 'amala', 'marlene', 'vicki', 'google deutsch', 'de-de-x-dea', 'de-de-x-nfh', 'sandy', 'shelley', 'flo'],
  it: ['alice', 'federica', 'paola', 'elsa', 'isabella', 'google italiano', 'it-it-x-kda', 'it-it-x-itb', 'sandy', 'shelley', 'flo'],
  zh: ['tingting', 'ting-ting', 'lili', 'meijia', 'yu-shu', 'huihui', 'yaoyao', 'xiaoxiao', 'xiaoyi', 'google 普通话', 'google 普通話', 'cmn-cn-x-cce', 'cmn-cn-x-ssa'],
  pl: ['zosia', 'ewa', 'paulina', 'agnieszka', 'zofia', 'marta', 'google polski', 'pl-pl-x-afb', 'pl-pl-x-oda', 'pl-pl-x-zfg'],
  pt: ['luciana', 'joana', 'catarina', 'francisca', 'fernanda', 'maria', 'helia', 'raquel', 'google português', 'pt-br-x-afs', 'pt-br-x-pte', 'pt-pt-x-sfs', 'pt-pt-x-jfb'],
};
const MALE_VOICE = /(\bmale\b|jorge|diego|juan|pablo|alvaro|álvaro|daniel|thomas|oliver|arthur|fred|alex|nicolas|henri|markus|hans|conrad|stefan|luca|cosimo|kangkang|yunxi|yunyang|rocko|reed|eddy|grandpa|ralph|albert|aaron|gordon|rishi|jacques|\bpaul\b|george|david|\bmark\b|\bguy\b|ryan|x-eed|x-eef|x-frb|x-frd|x-deb|x-ded|x-itc|x-itd|x-gbb|x-gbd|x-rjs|x-iol|krzysztof|jacek|marek|felipe|ricardo|antonio|duarte|cristiano|x-bmg|x-jmk|x-ptd|x-pmj)/i;
const NOVELTY = /(bad news|bahh|bells|boing|bubbles|cellos|wobble|zarvox|trinoids|whisper|jester|organ|superstar|good news|junior|kathy|princess)/i;

const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

// Devuelve la voz y si es seguro que es de mujer.
function pickVoice(lang: Language): { voice?: SpeechSynthesisVoice; female: boolean } {
  const all = window.speechSynthesis.getVoices().filter((v) => !NOVELTY.test(v.name));
  const code = SPEECH_LANG[lang].toLowerCase();
  const base = code.slice(0, 2);
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase();
  const sameLang = all.filter((v) => norm(v).startsWith(base) || (lang === 'zh' && /^(zh|cmn)/.test(norm(v))));
  const exactFirst = [...sameLang].sort((a, b) => Number(norm(b) === code) - Number(norm(a) === code));
  const id = (v: SpeechSynthesisVoice) => `${v.name} ${v.voiceURI}`.toLowerCase();
  for (const name of FEMALE_VOICES[lang]) {
    const v = exactFirst.find((x) => id(x).includes(name) && !MALE_VOICE.test(x.name));
    if (v) return { voice: v, female: true };
  }
  const female = exactFirst.find((v) => /female|mujer|femme|weiblich|donna|kobieta|feminina|女/i.test(id(v)));
  if (female) return { voice: female, female: true };
  const notMale = exactFirst.find((v) => !MALE_VOICE.test(id(v)));
  return { voice: notMale, female: false };
}

// Audios grabados de Rocío (public/audio/rocio). Si alguno falla, se usa la voz del móvil.
const AUDIO_FILE: Record<string, string> = {
  transport: '03-transporte', checkin: '04-checkin', tourism: '07-comer-y-visitar',
  events: '08-eventos', contact: '09-contacto', tools: '10-herramientas', end: '11-despedida',
  audioguides: '12-audioguias', // si falta el MP3, lo lee la voz del móvil
};
// Rocío grabó la presentación en 6 idiomas; en polaco y portugués la lee la voz del móvil.
const RECORDED_LANGS: Language[] = ['es', 'en', 'fr', 'de', 'it', 'zh'];
const hasRecording = (step: string, lang: Language) => RECORDED_LANGS.includes(lang) && (step === 'welcome' || step === 'wifi' || step in AUDIO_FILE);
function audioUrl(step: string, lang: Language, apartment: Apartment): string {
  const name = step === 'welcome' ? (apartment === 'ibarra' ? '01-bienvenida-ibarra' : '02-bienvenida-quevedo')
    : step === 'wifi' ? (apartment === 'ibarra' ? '06-wifi-ibarra' : '05-wifi-quevedo')
    : AUDIO_FILE[step];
  return `/audio/rocio/${lang}-${name}.mp3`;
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

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const getAudio = () => {
    if (!audioRef.current && typeof Audio !== 'undefined') {
      const a = new Audio();
      a.preload = 'auto';
      a.onplaying = () => setVoiceTalking(true);
      a.onended = () => setVoiceTalking(false);
      a.onpause = () => setVoiceTalking(false);
      audioRef.current = a;
    }
    return audioRef.current;
  };
  const stopAll = () => {
    const a = audioRef.current;
    if (a) { a.onerror = null; a.pause(); }
    if (canSpeak()) window.speechSynthesis.cancel();
    setVoiceTalking(false);
  };

  // Voz del móvil: solo si falta un audio grabado.
  const speakSynth = useCallback((t: string) => {
    if (!canSpeak()) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = SPEECH_LANG[lang] || 'en-GB';
    const { voice, female } = pickVoice(lang);
    if (voice) u.voice = voice;
    u.rate = lang === 'zh' ? 0.95 : 1;
    u.pitch = female ? 1.05 : 1.35;
    u.onstart = () => setVoiceTalking(true);
    u.onend = () => setVoiceTalking(false);
    u.onerror = () => setVoiceTalking(false);
    synth.speak(u);
  }, [lang]);

  const speak = useCallback((t: string) => {
    // Pasos sin audio grabado (p. ej. «audioguías»): voz del móvil directamente.
    if (!hasRecording(step.id, lang)) { const a0 = audioRef.current; if (a0) { a0.onerror = null; a0.pause(); } speakSynth(t); return; }
    const a = getAudio();
    if (canSpeak()) window.speechSynthesis.cancel();
    if (!a) { speakSynth(t); return; }
    let fellBack = false;
    const fallback = () => { if (!fellBack) { fellBack = true; speakSynth(t); } };
    a.onerror = fallback;
    a.pause();
    a.src = audioUrl(step.id, lang, apartment);
    a.currentTime = 0;
    a.play().catch((e: unknown) => {
      // NotAllowedError: el móvil aún no deja sonar; no se insiste con la voz sintética.
      if ((e as { name?: string })?.name !== 'NotAllowedError') fallback();
    });
  }, [lang, apartment, step.id, speakSynth]);

  // Precarga el audio del paso siguiente para que no haya espera.
  useEffect(() => {
    if (!open || !sound) return;
    const nextStep = HOST_STEPS[i + 1];
    if (!nextStep || !hasRecording(nextStep.id, lang)) return;
    const l = document.createElement('link');
    l.rel = 'prefetch'; l.as = 'audio'; l.href = audioUrl(nextStep.id, lang, apartment);
    document.head.appendChild(l);
    return () => { l.remove(); };
  }, [open, sound, i, lang, apartment]);

  // Lee en voz alta cada paso si el sonido está activado.
  useEffect(() => {
    if (!open || !sound) return;
    const t = window.setTimeout(() => speak(text), 150);
    return () => window.clearTimeout(t);
  }, [open, i, text, sound, speak]);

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
    if (!open) stopAll();
    return () => stopAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const on = !sound;
    setSound(on);
    try { localStorage.setItem(SOUND_KEY, on ? '1' : '0'); } catch { /* */ }
    if (on) speak(text); // dentro del toque: así el móvil permite el audio
    else stopAll();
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

  const close = () => { stopAll(); markSeen(); onClose(); };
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
          <div className="relative flex-1 min-w-0 mb-4 rounded-2xl bg-white text-[#2b1a12] shadow-2xl p-3.5" onClick={next}>
            <span className="absolute -left-2 bottom-6 w-4 h-4 bg-white rotate-45" aria-hidden />
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">{H.name}</p>
              {(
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
              <div className="flex flex-wrap gap-1 min-w-0" aria-hidden>
                {HOST_STEPS.map((s, k) => (
                  <span key={s.id} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-4 bg-primary' : 'w-1.5 bg-primary/25'}`} />
                ))}
              </div>
              <div className="flex gap-1 shrink-0">
                {i > 0 && (
                  <button type="button" onClick={(e) => { e.stopPropagation(); setI(i - 1); }} className="rounded-lg px-2 py-2 text-sm font-semibold text-muted-foreground" data-testid="button-host-back">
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
