// Horario y lugar de los eventos de Visita Sevilla.
// Sus fichas son texto libre («Horario: martes a sábados 10.00-20.00h domingos, 10.00-14.00h. Lunes cerrado»),
// así que aquí se interpreta para un día concreto. Ante la duda no se da hora: mejor nada que una equivocada.

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ªº]/g, '');

const WD: Record<string, number> = { domingo: 0, lunes: 1, martes: 2, miercoles: 3, jueves: 4, viernes: 5, sabado: 6 };
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const D = '(domingo|lunes|martes|miercoles|jueves|viernes|sabado)s?';
// Festivos de fecha fija: ese día manda el horario de «festivos», si lo hay.
const HOLIDAYS = ['01-01', '01-06', '02-28', '05-01', '08-15', '10-12', '11-01', '12-06', '12-08', '12-25'];
const HOLIDAY = 7;

const DAY_RE = new RegExp(`${D}\\s+(?:a|al|hasta)\\s+(?:el\\s+)?${D}|${D}|(fines? de semana)|(festivos?)|(todos los dias|diario|diariamente)`, 'g');
const T = '(\\d{1,2})(?:(?:[:.h]|,(?=\\d\\d\\s*h))(\\d{2}))?';
const H = '\\s*(h\\b\\.?|hrs?\\b\\.?|horas?\\b)?';
const TIME_RE = new RegExp(`(?<![\\d.,/])${T}${H}\\s*(?:-|–|—|a las|a|hasta las|hasta)\\s*${T}${H}(?![\\d]|\\s*(?:€|euros))|(?<![\\d.,/])${T}${H}(?![\\d]|\\s*(?:€|euros))`, 'g');
// Horas que no son las del evento: visitas guiadas, venta de entradas, apertura de puertas…
const SKIP = /guiad|reserva|venta|taquilla|apertura de puertas|duracion|abriran|clausura|inauguracion|telefono|oficina/;
// «Días lectivos», «vacaciones»: depende del calendario escolar.
const UNSURE = /lectiv|vacaciones|laborable/;

const hhmm = (h: string, m?: string) => (Number(h) < 25 && Number(m || 0) < 60 ? `${h.padStart(2, '0')}:${m || '00'}` : null);

interface Token { at: number; days?: number[]; time?: string; closed?: boolean }

function tokens(line: string): Token[] {
  const out: Token[] = [];
  for (const m of line.matchAll(DAY_RE)) {
    let days: number[];
    if (m[1]) {
      days = [];
      for (let d = WD[m[1]], i = 0; i < 7; d = (d + 1) % 7, i++) { days.push(d); if (d === WD[m[2]]) break; }
    } else if (m[3]) days = [WD[m[3]]];
    else if (m[4]) days = [6, 0];
    else if (m[5]) days = [HOLIDAY];
    else days = [0, 1, 2, 3, 4, 5, 6];
    out.push({ at: m.index!, days });
  }
  for (const m of line.matchAll(TIME_RE)) {
    let time: string | null = null;
    if (m[1]) {
      if (!(m[2] || m[3] || m[5] || m[6])) continue; // «10 a 20» sin la h: podría ser cualquier cosa
      const a = hhmm(m[1], m[2]), b = hhmm(m[4], m[5]);
      time = a && b ? `${a}–${b}` : null;
    } else if (m[8] || m[9]) time = hhmm(m[7], m[8]);
    if (time) out.push({ at: m.index!, time });
  }
  for (const m of line.matchAll(/cerrado|cierra/g)) out.push({ at: m.index!, closed: true });
  return out.sort((a, b) => a.at - b.at);
}

interface Group { days: number[] | null; times: string[]; closed: boolean }

function groups(line: string): Group[] | null {
  const ts = tokens(line);
  const firstTime = ts.findIndex((t) => t.time), firstDay = ts.findIndex((t) => t.days);
  // Días detrás de las horas («17:00 a 22:00 los viernes»): solo está claro si hay un único grupo.
  if (firstDay > firstTime && firstTime >= 0) {
    if (ts.slice(firstDay).some((t) => t.time)) return null;
    return [{ days: ts.flatMap((t) => t.days || []), times: ts.flatMap((t) => t.time || []), closed: false }];
  }
  const out: Group[] = [];
  let cur: Group | null = null;
  for (const t of ts) {
    if (t.days) {
      if (!cur || cur.times.length || cur.closed) out.push((cur = { days: [], times: [], closed: false }));
      cur.days!.push(...t.days);
    } else {
      if (!cur) out.push((cur = { days: null, times: [], closed: false }));
      if (t.closed) cur.closed = true; else cur.times.push(t.time!);
    }
  }
  return out.filter((g) => g.times.length || g.closed);
}

// Hay fichas con todo en un párrafo: se separan las frases y las etiquetas («… 45 Horario: … Visitas guiadas: …»).
export const splitLines = (lines: string[]) => lines.flatMap((l) => l
  .replace(/([a-záéíóúñ\d]{2}\.)\s+(?=[A-ZÁÉÍÓÚ¡¿])/g, '$1\n')
  .replace(/\s+(?=(?:horarios?|hora|lugar|d[oó]nde|cu[aá]ndo|precio|fechas?|(?:disponibles )?visitas? guiadas?|acceso gratuito)\b\s*:?)(?=[A-ZÁÉÍÓÚ])/gi, '\n')
  .split('\n')).map((l) => l.trim()).filter(Boolean);

const join = (times: string[]) => Array.from(new Set(times)).slice(0, 4).join(' · ');

/** Horario de ese día: `hours` si se sabe, `closed` si la ficha dice que ese día no hay. */
export function scheduleFor(lines: string[], date: string): { hours?: string; closed?: boolean } {
  const L = splitLines(lines).map((l) => plain(l).replace(/\s+/g, ' ').trim()).filter(Boolean);
  const day = new Date(`${date}T12:00:00Z`);
  const wd = day.getUTCDay();
  const holiday = HOLIDAYS.includes(date.slice(5));
  const dayNum = day.getUTCDate(), month = MONTHS[day.getUTCMonth()];

  // Líneas con fechas sueltas: «24 y 31 de diciembre, de 11:00 a 15:00», «25 diciembre y 1 de enero, cerrado».
  const dated = new RegExp(`((?:\\d{1,2}\\s*(?:,|y)\\s*)*\\d{1,2})\\s*(?:de\\s+)?(${MONTHS.join('|')})`, 'g');
  const isRange = (l: string) => /\d.*\b(al|hasta el)\b.*\d/.test(l);
  const rest: string[] = [];
  for (const l of L) {
    const ds = [...l.matchAll(dated)];
    if (!ds.length) { rest.push(l); continue; }
    if (isRange(l)) { rest.push(l.replace(dated, ' ').replace(/\b20\d\d\b/g, ' ')); continue; }
    if (SKIP.test(l)) { rest.push('|'); continue; }
    const mine = ds.some((m) => m[2] === month && m[1].split(/\D+/).map(Number).includes(dayNum));
    const ts = tokens(l.replace(dated, ' ').replace(/\b20\d\d\b/g, ' '));
    if (mine && ts.some((t) => t.time)) return { hours: join(ts.flatMap((t) => t.time || [])) };
    if (mine && ts.some((t) => t.closed)) return { closed: true };
    rest.push('|'); // de otra fecha: no se mezcla con el horario general
  }

  // «De martes a domingos» en su propia línea (o «Cuándo: sábados y domingos…»).
  for (const l of rest) {
    const m = l.match(new RegExp(`^(?:dias|cuando)?\\s*:?\\s*(?:de |los |todos los )?(${D}\\s+a\\s+${D}|${D}(?:\\s*(?:,|y)\\s*${D})*)\\s*(?:,? excepto.*|\\.)?$`));
    if (!m || holiday) continue;
    const days = tokens(m[1]).flatMap((t) => t.days || []);
    if (days.length && !days.includes(wd)) return { closed: true };
  }

  // «Cuándo: sábados y domingos de 9:00 a 14:30. EXCEPTO julio y agosto», aunque la hora vaya en otra línea.
  for (const l of rest) {
    if (new RegExp(`^\\W*excepto [^.\\d]*\\b${month}\\b`).test(l) || new RegExp(`\\bexcepto (?:en )?(?:[a-z]+(?:,| y) )*${month}\\b`).test(l)) return { closed: true };
    const days = /^\W*(cuando|dias)\b/.test(l) ? tokens(l).flatMap((t) => t.days || []) : [];
    if (days.length && !holiday && !days.includes(wd)) return { closed: true };
  }

  const usable = (l: string) => l !== '|' && !SKIP.test(l);
  const hasTime = (l: string) => usable(l) && tokens(l).some((t) => t.time);
  let start = rest.findIndex((l, i) => /^\W*(horarios?|horas?)\b/.test(l) && (hasTime(l) || (!!rest[i + 1] && hasTime(rest[i + 1]))));
  if (start < 0) start = rest.findIndex(hasTime);
  if (start < 0) return {};
  let block = rest[start];
  for (let i = start + 1; i < Math.min(rest.length, start + 5); i++) {
    if (!usable(rest[i]) || !tokens(rest[i]).length || rest[i].length > 160) break;
    block += ' ; ' + rest[i];
  }
  if (UNSURE.test(block)) return {};
  const gs = groups(block);
  if (!gs?.length) return {};
  const fits = (g: Group, d: number) => !g.days || g.days.includes(d);
  const mine = (holiday && gs.filter((g) => g.days?.includes(HOLIDAY)).length)
    ? gs.filter((g) => g.days?.includes(HOLIDAY))
    : gs.filter((g) => fits(g, wd));
  if (!mine.length) return holiday ? {} : { closed: true };
  if (mine.some((g) => g.closed && g.days)) return { closed: true };
  const hours = join(mine.flatMap((g) => g.times));
  return hours ? { hours } : {};
}

// Sitios habituales de la agenda. Se reconocen por el título o por las coordenadas del mapa de la ficha.
const PLACES: { name: string; re: RegExp; at?: [number, number] }[] = [
  { name: 'FIBES · Palacio de Congresos', re: /\bfibes\b/, at: [37.40422, -5.93213] },
  { name: 'Plaza del Museo', re: /plaza del museo/ },
  { name: 'Museo de Bellas Artes', re: /museo de bellas artes/, at: [37.39251, -6.00003] },
  { name: 'Casa de la Ciencia', re: /casa de la ciencia/, at: [37.37755, -5.99117] },
  { name: 'Convento del Santo Ángel, calle Rioja', re: /convento del santo angel/, at: [37.39086, -5.99616] },
  { name: 'Fundación Unicaja, Avda. de la Palmera 45', re: /fundacion unicaja/, at: [37.35993, -5.98181] },
  { name: 'Jardines de Cristina', re: /jardines de cristina/, at: [37.38124, -5.9944] },
  { name: 'CAAC · Monasterio de la Cartuja', re: /\bcaac\b|centro andaluz de arte contemporaneo/, at: [37.39861, -6.00722] },
  { name: 'CaixaForum', re: /caixaforum/, at: [37.39367, -6.00926] },
  { name: 'Acuario de Sevilla', re: /acuario de sevilla/, at: [37.37071, -5.99105] },
  { name: 'Casa natal de Cernuda, calle Acetres 6', re: /casa cernuda|casa natal de (?:luis )?cernuda/, at: [37.3915, -5.99305] },
  { name: 'Espacio Santa Clara', re: /espacio santa clara/, at: [37.39988, -5.99532] },
  { name: 'Real Alcázar', re: /real alcazar/, at: [37.38529, -5.99102] },
  { name: 'Iglesia de San Jacinto, Triana', re: /iglesia (?:de )?san jacinto|parroquia de san jacinto/, at: [37.38351, -6.00506] },
  { name: 'Paseo de la O, Triana', re: /paseo de la o\b/, at: [37.38723, -6.00483] },
  { name: 'Calle Feria', re: /calle feria\b/ },
  { name: 'Plaza del Duque', re: /plaza del duque/ },
  { name: 'Plaza del Cabildo', re: /plaza del cabildo/ },
  { name: 'Alameda de Hércules', re: /alameda de hercules|soho alameda/ },
  { name: 'Parque de María Luisa', re: /parque de maria luisa/ },
  { name: 'Muelle de la Sal', re: /muelle de la sal/ },
  { name: 'Jardines de la Buhaira', re: /jardines de la buhaira/ },
  { name: 'Teatro de la Maestranza', re: /teatro (?:de )?la maestranza/ },
  { name: 'Teatro Lope de Vega', re: /teatro lope de vega/ },
  { name: 'Teatro Central', re: /teatro central/ },
  { name: 'Cartuja Center', re: /cartuja center/ },
  { name: 'Espacio Turina', re: /espacio turina/ },
  { name: 'Atarazanas', re: /atarazanas/ },
];

const metres = (a: [number, number], lat: number, lng: number) => Math.hypot((a[0] - lat) * 111200, (a[1] - lng) * 88300);

export function placeFor(title: string, lines: string[], lat?: number, lng?: number): string | undefined {
  const t = plain(title);
  const byTitle = PLACES.find((p) => p.re.test(t));
  if (byTitle) return byTitle.name;
  lines = splitLines(lines);
  // «LUGAR: …», «Dónde: …» en la ficha.
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\W*(?:lugar|d[oó]nde|ubicaci[oó]n|direcci[oó]n)\s*(?::\s*|$)(.*)$/i);
    const v = m && (m[1] || lines[i + 1] || '').trim();
    if (v) {
      const known = PLACES.find((p) => p.re.test(plain(v)));
      return known ? known.name : v.split(/\.\s/)[0].replace(/[.\s]+$/, '').slice(0, 70);
    }
  }
  if (lat !== undefined && lng !== undefined) {
    const near = PLACES.filter((p) => p.at).map((p) => ({ p, d: metres(p.at!, lat, lng) })).sort((a, b) => a.d - b.d)[0];
    if (near && near.d < 60) return near.p.name;
  }
  // Un único sitio conocido en el texto: es ese. Si hay varios, no se adivina.
  const inText = PLACES.filter((p) => p.re.test(plain(lines.join(' '))));
  return inText.length === 1 ? inText[0].name : undefined;
}
