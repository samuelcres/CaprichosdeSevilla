import { AlertTriangle, Power, Thermometer, Fan, Wind, Timer, Lock, Lightbulb, CircleDot } from 'lucide-react';
import { AcGuide, AcButton, WasherGuide } from '@/lib/applianceGuides';
import { KitchenGuide, SimpleGuide, TvGuide } from '@/lib/kitchenTvGuides';
import acPhoto from '@assets/mando_aire_ibarra.webp';
import washerPhoto from '@assets/lavadora_ibarra.webp';
import washerPanelPhoto from '@assets/lavadora_botonera_ibarra.webp';
import hobPhoto from '@assets/vitro_ibarra.webp';
import microwavePhoto from '@assets/microondas_ibarra.webp';
import fridgePhoto from '@assets/nevera_ibarra.webp';
import { QuevedoKitchen, QuevedoControls, ControlMapText, QV_CONTROL_MARKERS } from '@/lib/quevedoGuides';
import qvWasherKeysPhoto from '@assets/mandos_lavadora_quevedo.webp';
import qvWasherDialPhoto from '@assets/mando_programas_lavadora_quevedo.webp';
import qvOvenControlsPhoto from '@assets/mandos_horno_quevedo.webp';
import qvDishwasherControlsPhoto from '@assets/mandos_lavavajillas_quevedo.webp';
import qvOvenPhoto from '@assets/horno_quevedo.webp';
import qvDishwasherPhoto from '@assets/lavavajillas_quevedo.webp';
import qvFridgePhoto from '@assets/nevera_quevedo.webp';
export { default as qvWasherPhoto } from '@assets/lavasecadora_quevedo.webp';
export { default as qvWasherPanelPhoto } from '@assets/lavasecadora_botonera_quevedo.webp';
export { default as qvTvPhoto } from '@assets/tv_quevedo.webp';

const AC_ICONS: Record<AcButton, typeof Power> = {
  power: Power,
  mode: CircleDot,
  temp: Thermometer,
  fan: Fan,
  swing: Wind,
  timer: Timer,
};

function Box({ title, children, icon: Icon }: { title: string; children: React.ReactNode; icon?: typeof Power }) {
  return (
    <section className="rounded-2xl bg-white border border-border shadow-sm p-4 space-y-2.5">
      <h3 className="flex items-center gap-2 font-bold text-[15px] text-foreground">
        {Icon && <Icon className="w-4 h-4 text-primary" />}
        {title}
      </h3>
      {children}
    </section>
  );
}

function Photo({ src, caption }: { src: string; caption: string }) {
  return (
    <div className="rounded-2xl bg-white border border-border shadow-sm overflow-hidden">
      <img src={src} alt={caption} loading="lazy" className="w-full h-auto max-h-80 object-cover" />
      <p className="px-4 py-2.5 text-xs text-muted-foreground border-t">{caption}</p>
    </div>
  );
}

function Alert({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 flex gap-3">
      <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
      <div className="space-y-1">
        <p className="font-bold text-amber-900 leading-snug">{title}</p>
        <p className="text-sm text-amber-900/90 leading-snug">{text}</p>
      </div>
    </div>
  );
}

// Foto ampliada de un panel con números encima de cada tecla o mando y su explicación debajo
function ControlMap({ src, markers, text, hint, footer }: {
  src: string;
  markers: readonly (readonly [number, number])[];
  text: ControlMapText;
  hint?: string;
  footer?: string;
}) {
  return (
    <Box title={text.title}>
      {hint && <p className="text-xs text-muted-foreground -mt-1">{hint}</p>}
      <div className="relative rounded-xl overflow-hidden">
        <img src={src} alt={text.title} loading="lazy" className="w-full h-auto block" />
        {markers.map(([x, y], i) => (
          <span
            key={i}
            aria-hidden
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[22px] h-[22px] rounded-full bg-[#d66e14] text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-white shadow"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol className="space-y-2 pt-1">
        {text.items.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm">
            <span className="shrink-0 w-6 h-6 rounded-full bg-[#d66e14] text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
            <span className="leading-snug pt-0.5">{item}</span>
          </li>
        ))}
      </ol>
      {footer && <p className="text-sm text-muted-foreground leading-snug border-t border-border pt-2">{footer}</p>}
    </Box>
  );
}

export function QvWasherControls({ c }: { c: QuevedoControls }) {
  return (
    <>
      <ControlMap src={qvWasherKeysPhoto} markers={QV_CONTROL_MARKERS.washerKeys} text={c.washerKeys} hint={c.hint} />
      <ControlMap src={qvWasherDialPhoto} markers={QV_CONTROL_MARKERS.washerDial} text={c.washerDial} />
    </>
  );
}

function SimpleGuidePanel({ g, photo, panelPhoto, id, controls }: { g: SimpleGuide; photo?: string; panelPhoto?: string; id: string; controls?: React.ReactNode }) {
  return (
    <div className="space-y-3" data-testid={`guide-${id}`}>
      {photo ? <Photo src={photo} caption={g.model} /> : <p className="text-xs text-muted-foreground px-1">{g.model}</p>}
      {g.alertTitle && g.alert && <Alert title={g.alertTitle} text={g.alert} />}
      {controls}
      <Box title={g.stepsTitle}>
        {panelPhoto && <img src={panelPhoto} alt={g.stepsTitle} loading="lazy" className="w-full h-auto rounded-xl mb-3" />}
        <ol className="space-y-2">
          {g.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">{i + 1}</span>
              <span className="leading-snug pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </Box>
      <Box title={g.tipsTitle} icon={Lightbulb}>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {g.tips.map((tip) => (
            <li key={tip} className="flex gap-2"><span className="text-primary">•</span><span className="leading-snug">{tip}</span></li>
          ))}
        </ul>
      </Box>
    </div>
  );
}

interface KitchenItem { id: string; guide: SimpleGuide; photo?: string; panelPhoto?: string; controls?: React.ReactNode }

export function KitchenPanel({ g }: { g: KitchenGuide }) {
  return (
    <KitchenItemsPanel
      items={[
        { id: 'hob', guide: g.hob, photo: hobPhoto },
        { id: 'microwave', guide: g.microwave, photo: microwavePhoto },
        { id: 'fridge', guide: g.fridge, photo: fridgePhoto },
      ]}
    />
  );
}

// Capricho de Quevedo: horno con microondas, lavavajillas y frigorífico
export function QuevedoKitchenPanel({ g, c }: { g: QuevedoKitchen; c: QuevedoControls }) {
  return (
    <KitchenItemsPanel
      items={[
        {
          id: 'oven', guide: g.oven, photo: qvOvenPhoto,
          controls: <ControlMap src={qvOvenControlsPhoto} markers={QV_CONTROL_MARKERS.oven} text={c.oven} hint={c.hint} />,
        },
        {
          id: 'dishwasher', guide: g.dishwasher, photo: qvDishwasherPhoto,
          controls: <ControlMap src={qvDishwasherControlsPhoto} markers={QV_CONTROL_MARKERS.dishwasher} text={c.dishwasher} hint={c.hint} footer={c.dishwasherPrograms} />,
        },
        { id: 'fridge', guide: g.fridge, photo: qvFridgePhoto },
      ]}
    />
  );
}

function KitchenItemsPanel({ items }: { items: KitchenItem[] }) {
  return (
    <div className="space-y-6" data-testid="panel-kitchen">
      <nav className="flex gap-2 overflow-x-auto pb-1">
        {items.map((it) => (
          <a key={it.id} href={`#kitchen-${it.id}`} className="shrink-0 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-primary shadow-sm">
            {it.guide.title}
          </a>
        ))}
      </nav>
      {items.map((it) => (
        <section key={it.id} id={`kitchen-${it.id}`} className="space-y-3 scroll-mt-20">
          <h2 className="font-bold text-lg px-1">{it.guide.title}</h2>
          <SimpleGuidePanel g={it.guide} photo={it.photo} panelPhoto={it.panelPhoto} id={it.id} controls={it.controls} />
        </section>
      ))}
    </div>
  );
}

export function TvPanel({ g, photo }: { g: TvGuide; photo?: string }) {
  return (
    <div data-testid="panel-tv">
      <SimpleGuidePanel g={g} photo={photo} id="tv" />
    </div>
  );
}

export function AcPanel({ g }: { g: AcGuide }) {
  const order: AcButton[] = ['power', 'mode', 'temp', 'fan', 'swing', 'timer'];
  return (
    <div className="space-y-3" data-testid="panel-ac">
      <div className="rounded-2xl bg-white border border-border shadow-sm overflow-hidden">
        <img src={acPhoto} alt={g.model} className="w-full h-auto" />
        <p className="px-4 py-2.5 text-xs text-muted-foreground border-t">{g.model}</p>
      </div>

      <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 flex gap-3" data-testid="ac-timer-alert">
        <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
        <div className="space-y-1">
          <p className="font-bold text-amber-900 leading-snug">{g.alertTitle}</p>
          <p className="text-sm text-amber-900/90 leading-snug">{g.alert}</p>
        </div>
      </div>

      <Box title={g.buttonsTitle}>
        <ul className="divide-y divide-border">
          {order.map((k) => {
            const Icon = AC_ICONS[k];
            return (
              <li key={k} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                <span className="shrink-0 w-9 h-9 rounded-full border-2 border-dashed border-primary/40 text-primary flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-sm">{g.buttons[k].label}</p>
                  <p className="text-[13px] text-muted-foreground leading-snug">{g.buttons[k].text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="text-xs rounded-xl bg-muted/60 p-2.5 leading-relaxed">
          <span className="font-semibold">{g.modesTitle}:</span> {g.modes}
        </p>
      </Box>

      <Box title={g.lockTitle} icon={Lock}>
        <p className="text-sm text-muted-foreground leading-snug">{g.lock}</p>
      </Box>

      <Box title={g.tipsTitle} icon={Lightbulb}>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {g.tips.map((tip) => (
            <li key={tip} className="flex gap-2"><span className="text-primary">•</span>{tip}</li>
          ))}
        </ul>
      </Box>
    </div>
  );
}

export function WasherPanel({ g, photo = washerPhoto, panelPhoto = washerPanelPhoto, controls }: { g: WasherGuide; photo?: string; panelPhoto?: string; controls?: React.ReactNode }) {
  return (
    <div className="space-y-3" data-testid="panel-washer">
      <Photo src={photo} caption={g.model} />

      {controls ?? <Box title={g.buttonsTitle}>
        <img src={panelPhoto} alt={g.buttonsTitle} loading="lazy" className="w-full h-auto rounded-xl mb-3" />
        <ul className="space-y-2">
          {g.buttons.map((b, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="shrink-0 w-6 h-6 rounded-full bg-[#d66e14] text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
              <span className="leading-snug pt-0.5">{b}</span>
            </li>
          ))}
        </ul>
      </Box>}

      <Box title={g.stepsTitle}>
        <ol className="space-y-2">
          {g.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">{i + 1}</span>
              <span className="leading-snug pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </Box>

      <Box title={g.drawerTitle}>
        <div className="grid grid-cols-3 gap-2">
          {g.drawer.map((d) => (
            <div key={d.tag} className="rounded-xl bg-muted/60 p-2.5 text-center">
              <p className="text-lg font-bold text-primary leading-none mb-1">{d.tag}</p>
              <p className="text-[11px] leading-snug text-muted-foreground">{d.text}</p>
            </div>
          ))}
        </div>
      </Box>

      <Box title={g.programsTitle}>
        <ul className="divide-y divide-border">
          {g.programs.map((p) => (
            <li key={p.name} className="py-2 first:pt-0 last:pb-0">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-[11px] text-muted-foreground whitespace-nowrap">{p.detail}</p>
              </div>
              <p className="text-[13px] text-muted-foreground leading-snug">{p.note}</p>
            </li>
          ))}
        </ul>
      </Box>

      <Box title={g.tipsTitle} icon={Lightbulb}>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {g.tips.map((tip) => (
            <li key={tip} className="flex gap-2"><span className="text-primary">•</span><span className="leading-snug">{tip}</span></li>
          ))}
        </ul>
      </Box>
    </div>
  );
}
