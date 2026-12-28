import { Bike, Zap, MapPin, Footprints, ExternalLink, Phone, AlertTriangle, ChevronRight } from 'lucide-react';
import type { Apartment, Language } from '@/lib/i18n';
import { MOBILITY_I18N, SHOPS, Shop, euros, nearestStations, walkMinutes } from '@/lib/mobilityInfo';

const btnOutline = 'inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white text-sm font-semibold py-2.5 px-2';

function Card({ icon: Icon, color, title, intro, testId, children }: {
  icon: typeof Bike; color: string; title: string; intro: string; testId: string; children: React.ReactNode;
}) {
  return (
    <article className="rounded-2xl bg-white border border-border shadow-sm p-4 space-y-4" data-testid={testId}>
      <div className="flex items-center gap-3">
        <span className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}><Icon className="w-6 h-6" /></span>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-base leading-tight">{title}</h3>
          <p className="text-sm text-muted-foreground leading-snug mt-0.5">{intro}</p>
        </div>
      </div>
      {children}
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h4 className="text-sm font-bold">{title}</h4>
      {children}
    </section>
  );
}

const Prices = ({ rows }: { rows: [label: string, price: string][] }) => (
  <dl className="rounded-xl bg-muted/60 px-3 divide-y divide-border text-sm">
    {rows.map(([label, price]) => (
      <div key={label} className="flex justify-between gap-3 py-2">
        <dt>{label}</dt>
        <dd className="font-semibold whitespace-nowrap">{price}</dd>
      </div>
    ))}
  </dl>
);

const Steps = ({ items }: { items: string[] }) => (
  <ol className="space-y-1.5 text-sm">
    {items.map((s, i) => (
      <li key={s} className="flex gap-2">
        <span className="shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">{i + 1}</span>
        <span className="leading-snug">{s}</span>
      </li>
    ))}
  </ol>
);

/** Bici pública, bici eléctrica y patinete: compañías, bonos, cómo se sacan y lo más cercano al apartamento. */
export default function MobilityCards({ apartment, address, lang, seviciUrl }: {
  apartment: Apartment; address: string; lang: Language; seviciUrl: string;
}) {
  const M = MOBILITY_I18N[lang] || MOBILITY_I18N.en;
  const eur = (n: number) => euros(n, lang);
  const walkUrl = (destination: string) =>
    `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(address)}&destination=${encodeURIComponent(destination)}&travelmode=walking`;

  const ShopBlock = ({ shop, rows }: { shop: Shop; rows: [string, string][] }) => (
    <div className="space-y-2">
      <p className="text-sm">
        <span className="font-semibold">{shop.name}</span>
        <span className="text-muted-foreground"> · {shop.address} · {M.walk(walkMinutes(apartment, shop.pos))}</span>
      </p>
      <Prices rows={rows} />
      <div className="grid grid-flow-col auto-cols-fr gap-2">
        <a href={walkUrl(`${shop.name}, ${shop.address}, Sevilla`)} target="_blank" rel="noopener noreferrer" className={btnOutline}><MapPin className="w-4 h-4 text-primary" /> Maps</a>
        <a href={shop.url} target="_blank" rel="noopener noreferrer" className={btnOutline}><ExternalLink className="w-4 h-4 text-primary" /> {M.web}</a>
        {shop.phone && <a href={`tel:${shop.phone}`} className={btnOutline}><Phone className="w-4 h-4 text-primary" /> {M.call}</a>}
      </div>
    </div>
  );

  return (
    <>
      <Card icon={Bike} color="bg-red-100 text-red-700" title={M.seviciTitle} intro={M.seviciIntro} testId="card-sevici">
        <Section title={M.nearest}>
          <ul className="rounded-xl border border-border divide-y divide-border">
            {nearestStations(apartment).map((s) => (
              <li key={s.name}>
                <a href={walkUrl(s.pos.join(','))} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2.5 text-sm">
                  <Footprints className="w-4 h-4 text-primary shrink-0" />
                  <span className="flex-1 min-w-0 font-medium">{s.name}</span>
                  <span className="text-muted-foreground whitespace-nowrap">{M.walk(s.minutes)}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </Section>
        <Section title={M.passes}>
          <Prices rows={[[M.day, eur(2.59)], [M.week, eur(13.33)], [M.year, eur(33.33)]]} />
          <p className="text-xs text-muted-foreground leading-snug">{M.extra.replace('{a}', eur(1.03)).replace('{b}', eur(2.04))}</p>
        </Section>
        <Section title={M.how}>
          <Steps items={M.seviciSteps} />
          <p className="text-xs text-muted-foreground leading-snug">{M.deposit}</p>
        </Section>
        <a href={seviciUrl} target="_blank" rel="noopener noreferrer" className={`${btnOutline} w-full`}><ExternalLink className="w-4 h-4 text-primary" /> Sevici</a>
      </Card>

      <Card icon={Zap} color="bg-lime-100 text-lime-800" title={M.ebikeTitle} intro={M.ebikeIntro} testId="card-ebikes">
        <p className="text-sm flex gap-1.5"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />{M.noStations}</p>
        <Section title={M.passes}>
          <p className="text-sm font-semibold">Lime</p>
          <Prices rows={[[M.perMinute, eur(0.33)], [M.bundle(30, 1), eur(3.99)], [M.bundle(60, 3), eur(7.99)], [M.bundle(180, 7), eur(17.99)]]} />
          <p className="text-sm font-semibold">Bolt</p>
          <Prices rows={[[M.perMinute, eur(0.27)], [M.bundle(25, 1), eur(3.75)], [M.bundle(60, 1), eur(8.4)], [M.bundle(200, 30), eur(17.99)]]} />
        </Section>
        <Section title={M.how}><Steps items={M.appSteps} /></Section>
        <div className="grid grid-cols-2 gap-2">
          <a href="https://www.li.me/" target="_blank" rel="noopener noreferrer" className={btnOutline}><ExternalLink className="w-4 h-4 text-primary" /> Lime</a>
          <a href="https://bolt.eu/" target="_blank" rel="noopener noreferrer" className={btnOutline}><ExternalLink className="w-4 h-4 text-primary" /> Bolt</a>
        </div>
        <div className="border-t border-border pt-4 space-y-2">
          <p className="text-sm">{M.shopEbike}</p>
          <ShopBlock shop={SHOPS.surf} rows={[[M.hours(1), eur(10)], [M.hours(3), eur(20)], [M.allDay, eur(30)], [M.h24, eur(40)]]} />
        </div>
      </Card>

      <Card icon={Zap} color="bg-teal-100 text-teal-700" title={M.scooterTitle} intro={M.scooterIntro} testId="card-scooters">
        <p className="rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm leading-snug p-3 flex gap-2">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />{M.scooterNotice}
        </p>
        <Section title={M.shops}>
          <div className="space-y-4">
            <ShopBlock shop={SHOPS.scoonet} rows={[[M.perHour, `${M.from} ${eur(5)}`], [M.h24, eur(60)]]} />
            <ShopBlock shop={SHOPS.surf} rows={[[M.hours(1), eur(15)], [M.hours(2), eur(25)], [M.hours(3), eur(30)], [M.allDay, eur(50)]]} />
          </div>
        </Section>
        <Section title={M.how}><Steps items={M.shopSteps} /></Section>
        <Section title={M.rules}>
          <ul className="space-y-1.5 text-sm list-disc pl-5 marker:text-primary">
            {M.scooterRules.map((r) => <li key={r} className="leading-snug">{r}</li>)}
          </ul>
        </Section>
      </Card>

      <p className="text-xs text-muted-foreground text-center px-2" data-testid="mobility-checked">{M.checked}</p>
    </>
  );
}
