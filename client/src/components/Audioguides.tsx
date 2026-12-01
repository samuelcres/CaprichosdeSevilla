// «Descubre Sevilla con Rocío»: audioguías culturales (sección adicional; no sustituye
// los audios cortos de bienvenida de Rocío).
// - Una sola tarjeta por lugar con sus versiones de idioma.
// - Un único <audio> compartido: nunca suenan dos audioguías a la vez.
// - preload="none" y sin reproducción automática: solo se descarga el MP3 que se escucha.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, RotateCw, X, Clock, BookOpen, Headphones, Loader2, ListOrdered, MapPin } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import HostCharacter from '@/components/HostCharacter';
import type { Apartment, Language } from '@/lib/i18n';
import {
  AUDIO_LANGS, AUDIO_UI, AudioUI, GUIDES, Guide, LANG_LABEL, LANG_SHORT, NEIGHBOURHOOD_GUIDE, NEIGHBOURHOOD_INTRO,
  audioUrl, defaultAudioLang, formatTime, guideById, scriptUrl,
} from '@/lib/audioguiasContent';

/* ───────────────────────── Reproductor compartido ───────────────────────── */

interface PlayerState {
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

function useGuidePlayer(appLang: Language) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<PlayerState>({ guideId: null, lang: appLang, playing: false, loading: false, time: 0, duration: 0, error: false });
  const pendingSeek = useRef<number | null>(null);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const a = new Audio();
      a.preload = 'none';
      a.addEventListener('timeupdate', () => setState((s) => ({ ...s, time: a.currentTime })));
      a.addEventListener('loadedmetadata', () => {
        if (pendingSeek.current !== null) { a.currentTime = pendingSeek.current; pendingSeek.current = null; }
        setState((s) => ({ ...s, duration: isFinite(a.duration) ? a.duration : s.duration }));
      });
      a.addEventListener('play', () => setState((s) => ({ ...s, playing: true, error: false })));
      a.addEventListener('playing', () => setState((s) => ({ ...s, loading: false })));
      a.addEventListener('waiting', () => setState((s) => ({ ...s, loading: true })));
      a.addEventListener('pause', () => setState((s) => ({ ...s, playing: false, loading: false })));
      a.addEventListener('ended', () => setState((s) => ({ ...s, playing: false })));
      a.addEventListener('error', () => setState((s) => ({ ...s, playing: false, loading: false, error: !!a.src })));
      audioRef.current = a;
    }
    return audioRef.current;
  }, []);

  // Al salir de la sección, la audioguía se detiene y se libera.
  useEffect(() => () => {
    const a = audioRef.current;
    if (a) { a.pause(); a.removeAttribute('src'); a.load(); }
  }, []);

  // Si otro reproductor de la app empieza a sonar, pausamos.
  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent).detail !== 'audioguide') audioRef.current?.pause();
    };
    window.addEventListener(AUDIO_PLAY_EVENT, onOther);
    return () => window.removeEventListener(AUDIO_PLAY_EVENT, onOther);
  }, []);

  const start = useCallback((guide: Guide, lang: Language, at = 0) => {
    const version = guide.audio[lang];
    if (!version) return;
    const a = getAudio();
    a.pause();
    pendingSeek.current = at > 0 ? at : null;
    a.src = audioUrl(version.file);
    a.preload = 'metadata';
    setState({ guideId: guide.id, lang, playing: false, loading: true, time: at, duration: version.duration, error: false });
    window.dispatchEvent(new CustomEvent(AUDIO_PLAY_EVENT, { detail: 'audioguide' }));
    a.play().catch(() => setState((s) => ({ ...s, loading: false })));

    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: version.title,
          artist: 'Rocío · Caprichos de Sevilla',
          artwork: [{ src: guide.photo, sizes: '800x533', type: 'image/webp' }],
        });
        navigator.mediaSession.setActionHandler('play', () => a.play());
        navigator.mediaSession.setActionHandler('pause', () => a.pause());
        navigator.mediaSession.setActionHandler('seekbackward', () => { a.currentTime = Math.max(0, a.currentTime - 10); });
        navigator.mediaSession.setActionHandler('seekforward', () => { a.currentTime = Math.min(a.duration || Infinity, a.currentTime + 10); });
      } catch { /* algunos navegadores no lo admiten */ }
    }
  }, [getAudio]);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a || !a.src) return;
    if (a.paused) {
      window.dispatchEvent(new CustomEvent(AUDIO_PLAY_EVENT, { detail: 'audioguide' }));
      a.play().catch(() => {});
    } else a.pause();
  }, []);

  const seek = useCallback((t: number) => {
    const a = audioRef.current;
    if (!a) return;
    const max = isFinite(a.duration) ? a.duration : state.duration;
    const v = Math.max(0, Math.min(max, t));
    if (a.readyState >= 1) a.currentTime = v; else pendingSeek.current = v;
    setState((s) => ({ ...s, time: v }));
  }, [state.duration]);

  const close = useCallback(() => {
    const a = audioRef.current;
    if (a) { a.pause(); a.removeAttribute('src'); a.load(); }
    setState((s) => ({ ...s, guideId: null, playing: false, loading: false, time: 0, error: false }));
  }, []);

  return { state, start, toggle, seek, close };
}

/* ───────────────────────── Tarjeta de lugar ───────────────────────── */

function LanguagePicker({ guide, value, onChange, ui, idPrefix }: { guide: Guide; value: Language; onChange: (l: Language) => void; ui: AudioUI; idPrefix: string }) {
  return (
    <div role="radiogroup" aria-label={ui.audioLanguage} className="flex flex-wrap gap-1.5" data-testid={`${idPrefix}-langs`}>
      {AUDIO_LANGS.map((l) => {
        const available = !!guide.audio[l];
        const selected = l === value;
        return (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={available ? LANG_LABEL[l] : `${LANG_LABEL[l]} · ${ui.notYet}`}
            title={available ? LANG_LABEL[l] : `${LANG_LABEL[l]} · ${ui.notYet}`}
            disabled={!available}
            onClick={() => onChange(l)}
            className={`min-w-[2.75rem] h-9 px-2 rounded-full text-xs font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              selected
                ? 'bg-primary text-primary-foreground border-primary'
                : available
                  ? 'bg-white dark:bg-card text-foreground border-border hover:border-primary'
                  : 'bg-muted text-muted-foreground/60 border-transparent line-through cursor-not-allowed'
            }`}
            data-testid={`${idPrefix}-lang-${l}`}
          >
            {LANG_SHORT[l]}
          </button>
        );
      })}
    </div>
  );
}

function PhotoCredit({ guide, ui }: { guide: Guide; ui: AudioUI }) {
  const c = guide.credit;
  return (
    <p className="text-[10px] leading-snug text-muted-foreground">
      {ui.photo}: <a href={guide.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{c.author}</a>
      {' · '}
      <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline">{c.license}</a>
      {' · Wikimedia Commons ('}{ui.photoChanges})
    </p>
  );
}

interface CardProps {
  guide: Guide;
  appLang: Language;
  ui: AudioUI;
  featured?: boolean;
  activeLang: Language | null; // idioma que suena si esta guía está cargada en el reproductor
  playing: boolean;
  onListen: (lang: Language) => void;
  onToggle: () => void;
  onRead: (lang: Language) => void;
}

function GuideCard({ guide, appLang, ui, featured = false, activeLang, playing, onListen, onToggle, onRead }: CardProps) {
  const [lang, setLang] = useState<Language>(() => defaultAudioLang(guide, appLang));
  // Si el huésped cambia el idioma de la app, la tarjeta lo sigue (si existe esa versión).
  useEffect(() => { setLang(defaultAudioLang(guide, appLang)); }, [appLang, guide]);

  const version = guide.audio[lang];
  const title = version?.title ?? guide.titles[appLang] ?? guide.titles.es;
  const isLoaded = activeLang !== null;
  const isThis = isLoaded && activeLang === lang;
  const idPrefix = `guide-${guide.id}`;

  const handleLang = (l: Language) => {
    setLang(l);
    if (isLoaded && l !== activeLang) onListen(l); // cambia el idioma de lo que está sonando
  };

  return (
    <article
      className={`overflow-hidden rounded-2xl bg-card border shadow-sm flex flex-col ${featured ? 'border-primary/40 ring-1 ring-primary/20' : 'border-border'}`}
      aria-labelledby={`${idPrefix}-title`}
      data-testid={`card-${idPrefix}`}
    >
      <div className={`relative bg-muted ${featured ? 'aspect-[16/9]' : 'aspect-[3/2]'}`}>
        <img
          src={guide.photo}
          srcSet={`${guide.photoSmall} 480w, ${guide.photo} 800w`}
          sizes={featured ? '(min-width: 896px) 860px, 100vw' : '(min-width: 640px) 420px, 100vw'}
          alt={guide.alt[appLang] ?? guide.alt.es}
          loading={featured ? 'eager' : 'lazy'}
          decoding="async"
          width={800}
          height={533}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {featured && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 text-primary px-2.5 py-1 text-xs font-bold shadow">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> {ui.featured}
          </span>
        )}
        {isLoaded && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-2.5 py-1 text-xs font-bold shadow">
            <Headphones className="w-3.5 h-3.5" aria-hidden="true" /> {ui.nowPlaying}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 id={`${idPrefix}-title`} className={`font-bold text-foreground leading-tight ${featured ? 'text-xl' : 'text-lg'}`} lang={version ? lang : undefined}>
            {title}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{guide.description[appLang] ?? guide.description.es}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {version && (
            <span className="inline-flex items-center gap-1 font-semibold text-foreground" title={ui.durationNote}>
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {formatTime(version.duration)}
              <span className="sr-only"> — {ui.durationNote}</span>
            </span>
          )}
          <span>{ui.audioLanguage}: <strong className="text-foreground">{LANG_LABEL[lang]}</strong></span>
        </div>

        <LanguagePicker guide={guide} value={lang} onChange={handleLang} ui={ui} idPrefix={idPrefix} />

        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => (isThis ? onToggle() : onListen(lang))}
            disabled={!version}
            className="flex-1 min-w-[12rem] inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-primary text-primary-foreground font-semibold shadow-sm hover:bg-primary/90 disabled:opacity-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
            data-testid={`${idPrefix}-listen`}
          >
            {isThis && playing ? <Pause className="w-5 h-5" aria-hidden="true" /> : <Headphones className="w-5 h-5" aria-hidden="true" />}
            {isThis ? (playing ? ui.pause : ui.resume) : ui.listen}
          </button>
          <button
            type="button"
            onClick={() => onRead(lang)}
            disabled={!version}
            className="inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-xl border border-border bg-white dark:bg-card text-sm font-medium hover:border-primary disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            data-testid={`${idPrefix}-read`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" /> {ui.read}
          </button>
        </div>

        <PhotoCredit guide={guide} ui={ui} />
      </div>
    </article>
  );
}

/* ───────────────────────── Barra del reproductor ───────────────────────── */

function PlayerBar({ state, ui, onToggle, onSeek, onClose }: { state: PlayerState; ui: AudioUI; onToggle: () => void; onSeek: (t: number) => void; onClose: () => void }) {
  if (!state.guideId) return null;
  const guide = guideById(state.guideId);
  const version = guide.audio[state.lang]!;
  const duration = state.duration || version.duration;
  const remaining = Math.max(0, duration - state.time);
  const chapterIdx = Math.max(0, version.chapters.reduce((acc, c, i) => (state.time + 0.5 >= c.start ? i : acc), 0));

  return (
    <section
      aria-label={`${ui.nowPlaying}: ${version.title}`}
      className="fixed inset-x-0 z-40 px-2 sm:px-4 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] sm:bottom-4"
      data-testid="audioguide-player"
    >
      <div className="max-w-4xl mx-auto rounded-2xl bg-white dark:bg-card border border-primary/25 shadow-[0_8px_30px_rgba(0,0,0,0.18)] p-3">
        <div className="flex items-center gap-3">
          <img src={guide.photoSmall} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold leading-tight line-clamp-1" lang={state.lang}>{version.title}</p>
            <p className="text-xs text-muted-foreground line-clamp-1">
              {LANG_LABEL[state.lang]} · <span lang={state.lang}>{version.chapters[chapterIdx]?.title}</span>
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label={ui.close} title={ui.close} className="h-10 w-10 shrink-0 rounded-full inline-flex items-center justify-center hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" data-testid="player-close">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-2">
          <input
            type="range"
            min={0}
            max={Math.round(duration)}
            step={1}
            value={Math.round(state.time)}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label={ui.seek}
            aria-valuetext={`${formatTime(state.time)} / ${formatTime(duration)}`}
            className="w-full h-2 accent-[hsl(var(--primary))] cursor-pointer"
            data-testid="player-seek"
          />
          <div className="flex justify-between text-[11px] tabular-nums text-muted-foreground" aria-hidden="true">
            <span title={ui.elapsed}>{formatTime(state.time)}</span>
            <span title={ui.remaining}>−{formatTime(remaining)}</span>
          </div>
          <p className="sr-only" aria-live="off">{ui.elapsed}: {formatTime(state.time)}. {ui.remaining}: {formatTime(remaining)}.</p>
        </div>

        <div className="mt-1 flex items-center justify-between gap-2">
          <label className="flex items-center gap-1.5 min-w-0 text-xs text-muted-foreground">
            <ListOrdered className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">{ui.chapters}</span>
            <select
              value={chapterIdx}
              onChange={(e) => onSeek(version.chapters[Number(e.target.value)].start)}
              className="max-w-[9.5rem] sm:max-w-[16rem] truncate rounded-md border border-border bg-transparent py-1 pl-1.5 pr-6 text-xs text-foreground"
              lang={state.lang}
              data-testid="player-chapters"
            >
              {version.chapters.map((c, i) => (
                <option key={i} value={i}>{i + 1}. {c.title} ({formatTime(c.start)})</option>
              ))}
            </select>
          </label>

          <div className="flex items-center gap-1">
            <button type="button" onClick={() => onSeek(state.time - 10)} aria-label={ui.back10} title={ui.back10} className="h-10 w-10 rounded-full inline-flex items-center justify-center hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" data-testid="player-back">
              <RotateCcw className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggle}
              aria-label={state.playing ? ui.pause : ui.play}
              title={state.playing ? ui.pause : ui.play}
              className="h-12 w-12 rounded-full bg-primary text-primary-foreground inline-flex items-center justify-center shadow hover:bg-primary/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
              data-testid="player-toggle"
            >
              {state.loading && state.playing ? <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" /> : state.playing ? <Pause className="w-6 h-6" aria-hidden="true" /> : <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => onSeek(state.time + 10)} aria-label={ui.forward10} title={ui.forward10} className="h-10 w-10 rounded-full inline-flex items-center justify-center hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" data-testid="player-forward">
              <RotateCw className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {state.error && <p role="alert" className="mt-1 text-xs text-destructive">{ui.audioError}</p>}
      </div>
    </section>
  );
}

/* ───────────────────────── «Leer la guía» ───────────────────────── */

interface ScriptData { title: string; chapters: { title: string; paragraphs: string[] }[]; sources: { id: number; url: string; title: string }[] }

function ScriptDialog({ target, ui, onClose }: { target: { guide: Guide; lang: Language } | null; ui: AudioUI; onClose: () => void }) {
  const [data, setData] = useState<ScriptData | null>(null);
  const [error, setError] = useState(false);
  const version = target ? target.guide.audio[target.lang] : undefined;

  useEffect(() => {
    if (!version) return;
    let alive = true;
    setData(null); setError(false);
    fetch(scriptUrl(version.file))
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((d) => { if (alive) setData(d); })
      .catch(() => { if (alive) setError(true); });
    return () => { alive = false; };
  }, [version]);

  return (
    <Dialog open={!!target} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="max-w-2xl max-h-[88dvh] overflow-y-auto" lang={target?.lang}>
        <DialogTitle className="pr-6 leading-tight">{version?.title}</DialogTitle>
        <DialogDescription>{ui.read} · {target ? LANG_LABEL[target.lang] : ''}</DialogDescription>
        {!data && !error && <p className="text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> {ui.loadingScript}</p>}
        {error && <p role="alert" className="text-sm text-destructive">{ui.scriptError}</p>}
        {data && (
          <div className="space-y-5 text-sm leading-relaxed">
            {data.chapters.map((c, i) => (
              <section key={i}>
                <h3 className="font-bold text-base mb-1.5">{i + 1}. {c.title}</h3>
                {c.paragraphs.map((p, j) => <p key={j} className="mb-2">{p}</p>)}
              </section>
            ))}
            {data.sources.length > 0 && (
              <section className="border-t pt-3">
                <h3 className="font-bold mb-1.5">{ui.sources}</h3>
                <ol className="list-decimal pl-5 space-y-1 text-xs text-muted-foreground" lang="es">
                  {data.sources.map((s) => (
                    <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline break-words">{s.title}</a></li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ───────────────────────── Sección completa ───────────────────────── */

export default function Audioguides({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const ui = AUDIO_UI[lang] ?? AUDIO_UI.en;
  const player = useGuidePlayer(lang);
  const [reading, setReading] = useState<{ guide: Guide; lang: Language } | null>(null);

  const featuredId = NEIGHBOURHOOD_GUIDE[apartment];
  const featured = guideById(featuredId);
  const others = useMemo(() => GUIDES.filter((g) => g.id !== featuredId), [featuredId]);

  const listen = (guide: Guide) => (l: Language) => {
    // Al cambiar de idioma la misma guía, se retoma en el mismo capítulo.
    let at = 0;
    if (player.state.guideId === guide.id && player.state.lang !== l) {
      const prev = guide.audio[player.state.lang]!.chapters;
      const idx = prev.reduce((acc, c, i) => (player.state.time + 0.5 >= c.start ? i : acc), 0);
      at = guide.audio[l]?.chapters[idx]?.start ?? 0;
    }
    player.start(guide, l, at);
  };

  const cardProps = (g: Guide) => ({
    guide: g,
    appLang: lang,
    ui,
    activeLang: player.state.guideId === g.id ? player.state.lang : null,
    playing: player.state.guideId === g.id && player.state.playing,
    onListen: listen(g),
    onToggle: player.toggle,
    onRead: (l: Language) => setReading({ guide: g, lang: l }),
  });

  return (
    <div className={`space-y-8 ${player.state.guideId ? 'pb-48 sm:pb-40' : ''}`} data-testid="audioguides">
      <div className="flex items-start gap-3 rounded-2xl bg-white/90 dark:bg-card border border-border p-4 shadow-sm">
        <HostCharacter className="w-14 h-16 shrink-0" />
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground leading-tight">{ui.sectionTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{ui.sectionIntro}</p>
          <p className="mt-1 text-xs text-muted-foreground">{ui.aboutAudio}</p>
        </div>
      </div>

      <section aria-labelledby="audioguides-neighbourhood" className="space-y-3">
        <h2 id="audioguides-neighbourhood" className="text-lg font-bold text-foreground flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" aria-hidden="true" /> {ui.neighbourhood}
        </h2>
        <p className="text-sm text-foreground/90" data-testid="neighbourhood-intro">{NEIGHBOURHOOD_INTRO[apartment][lang] ?? NEIGHBOURHOOD_INTRO[apartment].es}</p>
        <GuideCard featured {...cardProps(featured)} />
      </section>

      <section aria-labelledby="audioguides-explore" className="space-y-3">
        <div>
          <h2 id="audioguides-explore" className="text-lg font-bold text-foreground flex items-center gap-2">
            <Headphones className="w-5 h-5 text-primary" aria-hidden="true" /> {ui.explore}
          </h2>
          <p className="text-sm text-muted-foreground">{ui.exploreIntro}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {others.map((g) => <GuideCard key={g.id} {...cardProps(g)} />)}
        </div>
        <p className="text-xs text-muted-foreground text-center">{ui.durationNote}</p>
      </section>

      <PlayerBar state={player.state} ui={ui} onToggle={player.toggle} onSeek={player.seek} onClose={player.close} />
      <ScriptDialog target={reading} ui={ui} onClose={() => setReading(null)} />
    </div>
  );
}
