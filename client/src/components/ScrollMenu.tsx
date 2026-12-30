import { VISITOR } from '@/components/VisitorNotice';
import { isGuest } from '@/lib/guestAccess';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, List } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import { eventsPhrase } from '@/components/ListMenu';
import { TransportCredits, TransportMosaic } from '@/components/TransportPhotos';
import { HOST, type HostStep } from '@/lib/hostTourContent';
import { rememberChapter, takeChapter, VIEW_LABEL } from '@/lib/menuView';
import type { Apartment, Language } from '@/lib/i18n';

export interface Chapter {
  id: string;
  icon: React.ReactNode;
  title: string;
  photo: string;
  photoPosition: string;
}

interface ScrollMenuProps {
  chapters: Chapter[];
  apartment: Apartment;
  lang: Language;
  onSelect: (id: string) => void;
  onShowList: () => void;
}

const chapterEl = (id: string) => document.getElementById(`chapter-${id}`);

/** Menú con scroll: cada sección ocupa casi toda la pantalla, con su foto, una frase y un botón. */
export default function ScrollMenu({ chapters, apartment, lang, onSelect, onShowList }: ScrollMenuProps) {
  const V = VIEW_LABEL[lang] || VIEW_LABEL.en;
  const H = HOST[lang] || HOST.en;
  const [active, setActive] = useState<string | null>(null);

  // Al volver de una sección se sigue el recorrido donde se dejó.
  useLayoutEffect(() => {
    const id = takeChapter();
    if (id) chapterEl(id)?.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }, []);

  // El scroll se acomoda suavemente a cada sección (solo en esta vista).
  useEffect(() => {
    document.documentElement.classList.add('menu-snap');
    return () => document.documentElement.classList.remove('menu-snap');
  }, []);

  // Marca en la barra inferior la sección que está en el centro de la pantalla.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const id = e.target.id.replace('chapter-', '');
        if (e.isIntersecting) setActive(id);
        else setActive((prev) => (prev === id ? null : prev));
      }
    }, { rootMargin: '-50% 0px -50% 0px' });
    chapters.forEach((c) => { const el = chapterEl(c.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [chapters.length]);

  const visitor = VISITOR[lang] || VISITOR.en;
  const text = (id: string) => (!isGuest() && (id === 'wifi' || id === 'checkin') ? visitor.locked : !isGuest() && id === 'events' ? visitor.events : id === 'events' ? eventsPhrase(lang) : id === 'wifi' && apartment === 'ibarra' ? H.wifiIbarra : H.steps[id as HostStep]);
  const open = (id: string) => { rememberChapter(id); onSelect(id); };

  return (
    <div className="space-y-5 sm:space-y-10" data-testid="menu-scroll">
      {chapters.map((c, i) => (
        <section
          key={c.id}
          id={`chapter-${c.id}`}
          aria-labelledby={`chapter-title-${c.id}`}
          className="menu-chapter flex flex-col sm:flex-row sm:even:flex-row-reverse overflow-hidden rounded-3xl bg-card border border-border shadow-lg min-h-[calc(100dvh-11rem)] sm:min-h-[26rem]"
        >
          <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => open(c.id)} className="relative flex-1 min-h-56 sm:w-1/2 overflow-hidden bg-muted">
            {c.id === 'transport' ? <TransportMosaic /> : <img
              src={c.photo}
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
              className="absolute inset-0 w-full h-full object-cover brightness-[1.08]"
              style={{ objectPosition: c.photoPosition }}
            />}
          </button>
          <div className="sm:w-1/2 p-5 sm:p-8 flex flex-col justify-center gap-3 sm:gap-4" data-testid={`card-menu-${c.id}`}>
            <div className="flex items-center gap-3">
              <span className="shrink-0 w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center [&_svg]:w-6 [&_svg]:h-6">{c.icon}</span>
              <h2 id={`chapter-title-${c.id}`} className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">{c.title}</h2>
            </div>
            <p className="text-base sm:text-lg text-muted-foreground leading-snug">{text(c.id)}</p>
            <button
              type="button"
              onClick={() => open(c.id)}
              aria-label={`${V.open}: ${c.title}`}
              className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-semibold text-lg px-6 py-3 shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
              data-testid={`button-open-${c.id}`}
            >
              {V.open}<ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </section>
      ))}

      <ViewSwitch icon={<List className="w-4 h-4" />} label={V.toList} onClick={onShowList} testId="button-view-list-end" />

      <TransportCredits lang={lang} />

      <StepButtons ids={chapters.map((c) => c.id)} labels={V} onShowList={onShowList} />

      <BottomNav activeId={active} onSelect={(id) => chapterEl(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })} />
    </div>
  );
}

/** Botones para subir o bajar una sección, además de deslizar con el dedo. */
function StepButtons({ ids, labels, onShowList }: { ids: string[]; labels: (typeof VIEW_LABEL)[Language]; onShowList: () => void }) {
  const [edge, setEdge] = useState({ top: true, bottom: false });
  // Destino del desplazamiento en curso: así dos toques seguidos avanzan dos secciones.
  const pending = useRef<number | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
  // Paradas del recorrido: la portada y el inicio de cada sección, bajo la cabecera.
  const stops = () => [0, ...ids.flatMap((id) => {
    const el = chapterEl(id);
    if (!el) return [];
    const top = el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(el).scrollMarginTop);
    return [Math.min(top, maxScroll())];
  })];

  useEffect(() => {
    let timer = 0;
    const update = () => {
      // En la portada, los botones quedan por debajo de los accesos y el buscador, sin taparlos.
      const home = document.querySelector('.menu-top')?.getBoundingClientRect().bottom ?? 0;
      box.current?.style.setProperty('--steps-min', `${Math.max(0, home + 12)}px`);
      const all = stops();
      const top = window.scrollY <= 8;
      const bottom = window.scrollY >= all[all.length - 1] - 8;
      setEdge((prev) => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { pending.current = null; }, 150);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids.join()]);

  const step = (dir: 1 | -1) => {
    const from = pending.current ?? window.scrollY;
    const target = dir === 1 ? stops().find((y) => y > from + 8) : stops().reverse().find((y) => y < from - 8);
    if (target === undefined) return;
    pending.current = target;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  const cls = 'w-11 h-11 rounded-full bg-white/95 dark:bg-card border border-primary/40 text-primary shadow-lg flex items-center justify-center transition-opacity disabled:opacity-40 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50';
  return (
    <div ref={box} className="fixed z-30 right-5 top-[max(32%,var(--steps-min,0px))] [@media(max-height:700px)]:top-[max(24%,var(--steps-min,0px))] sm:!top-auto sm:bottom-6 sm:right-6 flex flex-col gap-2" data-testid="scroll-steps">
      <button type="button" className={`${cls} flex-col text-[9px] font-bold leading-none`} onClick={onShowList} aria-label={labels.toList} title={labels.toList} data-testid="button-view-list">
        <List className="w-5 h-5" />{labels.list}
      </button>
      <button type="button" className={cls} onClick={() => step(-1)} disabled={edge.top} aria-label={labels.up} title={labels.up} data-testid="button-scroll-up">
        <ChevronUp className="w-6 h-6" />
      </button>
      <button type="button" className={cls} onClick={() => step(1)} disabled={edge.bottom} aria-label={labels.down} title={labels.down} data-testid="button-scroll-down">
        <ChevronDown className="w-6 h-6" />
      </button>
    </div>
  );
}

export function ViewSwitch({ icon, label, onClick, testId }: { icon: React.ReactNode; label: string; onClick: () => void; testId: string }) {
  return (
    <div className="shrink-0 flex justify-center">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-card border border-primary/40 shadow-sm px-4 py-1.5 text-sm font-semibold text-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
        data-testid={testId}
      >
        {icon}{label}
      </button>
    </div>
  );
}
