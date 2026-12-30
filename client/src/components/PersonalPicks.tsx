// «Para vuestra familia» / «Para vosotros dos»: selección según los huéspedes de la reserva (?huespedes=).
// Solo con el enlace personal; las rutas siguen abiertas para todos en Transporte y paseos.
import { ChevronRight, Footprints, Heart, Music, Users, UtensilsCrossed } from 'lucide-react';
import { useLocation } from 'wouter';
import { guestAudience } from '@/lib/guests';
import { isGuest } from '@/lib/guestAccess';
import { WALK_TEXT, type Audience, type WalkId } from '@/lib/walkRoutes';
import { ibarraRestaurants, quevedoRestaurants, restaurantText } from '@/lib/restaurantData';
import type { Apartment, Language } from '@/lib/i18n';

type L8 = Record<Language, string>;
const TITLE: Record<Audience, L8> = {
  familias: { es: 'Para vuestra familia', en: 'For your family', fr: 'Pour votre famille', de: 'Für Ihre Familie', it: 'Per la vostra famiglia', zh: '为您的家庭推荐', pl: 'Dla waszej rodziny', pt: 'Para a sua família' },
  parejas: { es: 'Para vosotros dos', en: 'For the two of you', fr: 'Pour vous deux', de: 'Für Sie zu zweit', it: 'Per voi due', zh: '为二位推荐', pl: 'Dla was dwojga', pt: 'Para vocês dois' },
};
const FLAMENCO: { title: L8; text: L8 } = {
  title: { es: 'Una noche de flamenco', en: 'A night of flamenco', fr: 'Une soirée flamenco', de: 'Ein Flamenco-Abend', it: 'Una serata di flamenco', zh: '弗拉门戈之夜', pl: 'Wieczór flamenco', pt: 'Uma noite de flamenco' },
  text: { es: 'Tablaos y teatros, con sus enlaces.', en: 'Tablaos and theatres, with their links.', fr: 'Tablaos et théâtres, avec leurs liens.', de: 'Tablaos und Theater mit ihren Links.', it: 'Tablao e teatri, con i loro link.', zh: '弗拉门戈演出场所与剧院及其链接。', pl: 'Tablao i teatry wraz z linkami.', pt: 'Tablaos e teatros, com os seus links.' },
};
const WALKS: Record<Audience, WalkId[]> = { familias: ['tesoro', 'parque', 'macarena'], parejas: ['besos', 'atardecer'] };
/** Mesa para dos: terraza junto a los jardines (Ibarra) o azotea con vistas (Quevedo). */
const DINNER: Record<Apartment, string> = { ibarra: 'santelmo', quevedo: 'recoveco' };

const row = 'w-full min-h-14 flex items-center gap-3 py-2.5 text-left';

function RowBody({ icon: Icon, title, text }: { icon: typeof Heart; title: string; text: string }) {
  return (
    <>
      <span className="shrink-0 w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><Icon className="w-5 h-5" aria-hidden="true" /></span>
      <span className="flex-1 min-w-0">
        <span className="block font-semibold text-foreground leading-tight">{title}</span>
        <span className="text-xs text-muted-foreground leading-snug line-clamp-2">{text}</span>
      </span>
      <ChevronRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
    </>
  );
}

export default function PersonalPicks({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const [, setLocation] = useLocation();
  const audience = isGuest() ? guestAudience() : null;
  if (!audience) return null;
  const Icon = audience === 'familias' ? Users : Heart;
  const dinner = audience === 'parejas'
    ? (apartment === 'ibarra' ? ibarraRestaurants : quevedoRestaurants).find((r) => r.id === DINNER[apartment])
    : undefined;
  return (
    <section className="rounded-2xl bg-white dark:bg-card border-2 border-primary/30 shadow-sm px-4 pt-3 pb-1" data-testid={`personal-picks-${audience}`}>
      <h2 className="font-bold text-lg flex items-center gap-2"><Icon className="w-5 h-5 text-primary" aria-hidden="true" />{TITLE[audience][lang]}</h2>
      <div className="divide-y divide-border">
        {WALKS[audience].map((id) => (
          <button key={id} type="button" className={row} onClick={() => setLocation(`/transport?tab=movearound&ruta=${id}`)} data-testid={`pick-${id}`}>
            <RowBody icon={Footprints} title={WALK_TEXT[id].title[lang]} text={WALK_TEXT[id].why[lang]} />
          </button>
        ))}
        {dinner && (
          <a href={dinner.mapsUrl} target="_blank" rel="noopener noreferrer" className={row} data-testid="pick-dinner">
            <RowBody icon={UtensilsCrossed} title={dinner.name} text={restaurantText(dinner, lang).description} />
          </a>
        )}
        {audience === 'parejas' && (
          <button type="button" className={row} onClick={() => setLocation('/events?tab=flamenco')} data-testid="pick-flamenco">
            <RowBody icon={Music} title={FLAMENCO.title[lang]} text={FLAMENCO.text[lang]} />
          </button>
        )}
      </div>
    </section>
  );
}
